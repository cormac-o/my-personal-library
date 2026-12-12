from flask import Blueprint, current_app, jsonify, make_response, request
from database import db
from sqlalchemy import text
import bcrypt
import re
import uuid
import jwt
from datetime import datetime, timedelta, timezone
from decorators import token_required

auth_bp = Blueprint('auth', __name__)

USERNAME_REGEX = r'^[a-zA-Z0-9_]{3,}$'  # Minimum three characters, alphanumeric and underscores only
EMAIL_REGEX = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$' 
PASSWORD_REGEX = r'^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$'  # Minimum eight characters, at least one letter and one number

@auth_bp.route('/api/v1.0/login', methods=['POST'])
def login():
    auth = request.get_json()  # Expecting JSON payload with "username" and "password"

    #Verify that user has provided credentials
    if not auth or not auth.get("username") or not auth.get("password"):
        return make_response(jsonify({'message': 'Missing credentials'}), 401)

    username = auth.get("username")
    password = auth.get("password")

    #Find user in database
    if username:
        user = db.session.execute(text("SELECT * FROM users WHERE username = :username;"), {'username': username}).fetchone()

    if not user:
        return make_response(jsonify({'message': 'Invalid Credentials'}), 401)

    #Check if password is correct.
    if bcrypt.checkpw(password.encode('utf-8'), user.passhash.encode('utf-8')):

        #Token Generation - Created Helper Function.

        now = datetime.now(timezone.utc)
        access_expires = now + timedelta(seconds=15)
        access_token = createToken(user.user_id, 'access', access_expires)

        refresh_expires = now + timedelta(minutes=10)
        refresh_token = createToken(user.user_id, 'refresh', refresh_expires)

        token_id = str(uuid.uuid4())

        db.session.execute(text(
            "INSERT INTO refresh_tokens(token_id, user_id, refresh_token, issued_at, expires_at, revoked)"
            "VALUES(:token_id, :user_id, :refresh_token, :issued_at, :expires_at, :revoked)"), {
                'token_id': token_id,
                'user_id': user.user_id,
                'refresh_token': refresh_token,
                'issued_at': now,
                'expires_at': refresh_expires,
                'revoked': False
            }
        )
        db.session.commit()


        response = make_response(jsonify({
            'message': 'Login successful',
            'access_token': access_token
        }), 200)

        response.set_cookie(
            'refresh_token',
            refresh_token,
            httponly=True, 
            secure=False,
            samesite='Lax',
            path='/'
        )

        return response
    else:
        return make_response(jsonify({'message': 'Invalid Credentials'}), 401)

def createToken(userId, tokenType, expires):

    token = jwt.encode(
        {
            'user_id': str(userId),
            'type': tokenType,
            'exp': expires
        },
        current_app.config['SECRET_KEY'],
        algorithm='HS256'
    )
    return token

@auth_bp.route('/api/v1.0/auth/refresh', methods=['POST'])
def refreshToken():

    refresh_token = request.cookies.get('refresh_token')  # Get the refresh token from cookies

    if not refresh_token:
        return make_response(jsonify({'message': 'Missing Token'}), 401)

    try:
        payload = jwt.decode(
            refresh_token,
            current_app.config['SECRET_KEY'],
            algorithms=['HS256']
        )
    except jwt.ExpiredSignatureError:
        return make_response(jsonify({'message': 'Refresh Token Expired'}), 401)

    if payload['type'] != 'refresh':
        return make_response(jsonify({'message': 'Invalid Token Type'}), 401)

    result = db.session.execute(text(
        "SELECT * " \
        "FROM refresh_tokens " \
        "WHERE refresh_token = :refresh_token " \
        "AND revoked = FALSE"
    ), {'refresh_token': refresh_token}).fetchone()

    if not result:
        return make_response(jsonify({'message': 'Invalid Token'}), 401)

    expires = datetime.now(timezone.utc) + timedelta(seconds=15)
    access_token = createToken(result.user_id, 'access', expires)

    return make_response(jsonify({
        'message': 'Token Generated Successfully',
        'access_token': access_token,
    }), 200)

@auth_bp.route('/api/v1.0/logout', methods=['POST'])
@token_required
def logout(user_id):
    db.session.execute(text(
        "DELETE FROM refresh_tokens WHERE user_id = :uid;"), {'uid': user_id}
    )
    db.session.commit()

    response = make_response(jsonify({'message': 'Logged Out Successfully'}), 200)

    response.set_cookie(
        'refresh_token',
        ''
    )

    return response

@auth_bp.route('/api/v1.0/register', methods=['POST'])
def register():
    #Snippet to generate passhash:
    #passhash = bcrypt.hashpw((<plaintext password>.encode("utf-8")), bcrypt.gensalt()).decode("utf-8")
    
    if ( request.form and 
        'username' in request.form and
        'email' in request.form and
        'password' in request.form):

        #data:
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']

        if not re.match(EMAIL_REGEX, email):
            return make_response(jsonify({'message': 'Invalid email format'}), 400)

        if not re.match(PASSWORD_REGEX, password):
            return make_response(jsonify({'message': 'Invalid password format'}), 400)

        if not re.match(USERNAME_REGEX, username):
            return make_response(jsonify({'message': 'Invalid username format'}), 400)

        user_id = str(uuid.uuid4())  # Generate a unique user ID
        passhash = bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


        result = db.session.execute(text("INSERT INTO users (user_id,username, email, passhash)" \
        "VALUES (:user_id, :username, :email, :passhash) RETURNING user_id;"), 
        { 'user_id': user_id, 'username': username, 'email': email, 'passhash': passhash })

        db.session.commit()

        return make_response(jsonify({'message': 'User registered successfully'}), 201)