The purpose of this file is to outline user stories that will direct effort towards completing the MVP.

User Stories will be archived when they are fulfilled, this is a living document of a kind of backlog of stories to be completed.


==================
Step 1 - User Auth
==================

MVP Features:
Register User, Login/Logout, view user details, update user details, delete user details.

- As a user, I want to register so I can access the app.
- As a user, I want to view my profile details so I can ensure they are correct.
- As a user, I want to update my details so they stay correct.
- As a user, I want to delete my account so that my personal details are removed.
- As a user, I want to login with a password so that my details are protected.
- As a user, I want to logout so that my details cannot be accessed when I am not using the app.


============================
NEXT STEPS
============================
I've created View All Books, and View One Book

Next:
- Create Media(Logic for Book)
- Delete Book
- Update Book

Then:
- User Authentication (login, logout, access-control)
- User CRUD (register, update details, delete user)
- Personal Notes CRUD (separate the media item from the users' own instance of it)

- Expand functionality to Movies
- Validation and Error Handling
- Clean up UI
- Create Migration Files for Database and Test Data


============================
NEXT STEPS - 12/12/26
============================
I've got these features implemented:
- Rough Navigation
- CRD on Media: books & movies.
- Login and Authentication
- Refresh Token fully working.

Next: 
Update media - books and movies. (Full CRUD working)

Then:
- big chunky: USER-specific Functionality
- User info, logout, profile.
- MyCollection - add media to Collection
- UserMedia - update, add notes.

After that:
- Register User, Close Account, Update User details. (User CRUD, protected paths, admin controls.)
- UI Updates
- Database Migration files.
