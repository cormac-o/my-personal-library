from flask import jsonify, make_response, request
from . import media_bp
from sqlalchemy import text
from database import db
import uuid

def create_movie(media_id, data):
    director = data.get('director')

    if not director:
        return make_response(jsonify({'message': 'Missing required fields'}), 400)

    movie_id = str(uuid.uuid4())

    row = db.session.execute(text(
        "INSERT INTO movies(movie_id, media_id, director)"
        "VALUES (:movie_id, :media_id, :director)"
        "RETURNING movie_id;"),
        {'movie_id': movie_id, 'media_id': media_id, 'director': director}
    ).fetchone()

    db.session.commit()

    movie_id = row[0]

    return make_response(jsonify({'message': 'Movie created successfully', 'movie': movie_id}), 201)

@media_bp.route('/api/v1.0/media/movies/<string:media_id>', methods=['GET'])
def get_movie_by_media_id(media_id):
    result = db.session.execute(text(
        "SELECT m.*, f.director FROM media m " \
        "JOIN movies f on m.media_id = f.media_id " \
        "WHERE m.media_id = :media_id;"),
        {'media_id': media_id}
    ).mappings().first()

    if not result:
        return make_response(jsonify({'message': 'Movie not found'}), 404)

    return make_response(jsonify(dict(result)), 200)

@media_bp.route('/api/v1.0/media/movies', methods=['GET'])
def get_all_movies():

    page = request.args.get('page', default=1, type=int)
    limit = request.args.get('limit', default=10, type=int)
    offset = (page - 1) * limit
    
    result = db.session.execute(text("SELECT m.media_id, f.movie_id, f.director, m.year, m.title " \
    "FROM media m " \
    "JOIN movies f on m.media_id = f.media_id " \
    "ORDER BY director " \
    "LIMIT :limit OFFSET :offset ;"),
    {'limit': limit, 'offset': offset}).mappings().all()
        
    movies = [dict(row) for row in result]
    
    return make_response(jsonify(movies), 200)
