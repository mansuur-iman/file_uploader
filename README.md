# FileCloud

A secure, cloud-based file and folder management system built with Node.js, Express, Prisma, PostgreSQL, and EJS.
Users can create folders, upload files, manage content, and generate shareable links with expiration support.

## LIVE DEMO
https://file-cloud-89fq.onrender.com

## Live Features
1. User authentication (Passport.js session-based login)
2. Create, rename, and delete folders
3. Upload files into specific folders
4. View and download uploaded files
5. Generate shareable folder links with expiration
6. Session persistence using PostgreSQL (Prisma Session Store)
7. Server-rendered UI using EJS templates
8. Tech Stack

### Backend

- Node.js
- Express.js
- Passport.js (Authentication)
- Prisma ORM
- PostgreSQL (Neon DB)

### Frontend

- EJS (Server-side rendering)
- HTML, CSS 

### Other

1. Multer (File uploads)
2. express-session (Session handling)
3. dotenv (Environment variables)

## Installation

1. Clone the repository
* git clone https://github.com/mansuur-iman/file_uploader.git
* cd file_uploader
2. Install dependencies
* npm install
3. Setup environment variables

Create a .env file:

DATABASE_URL="your_postgres_connection_string"
SECRET="your_session_secret"
4. Run database migrations
npx prisma migrate dev
5. Start the server
node app.js || npm run start


## Authentication Flow

- /users/login → Login page
- /users/sign-up → Register page
- /folders → Protected route (requires login)
- Session stored in PostgreSQL using Prisma Session Store

## Folder Features

1. Create folder → stored per user
2. View all folders → /folders
3. Open folder → /folders/:id
4. Rename folder → POST /folders/:id/edit
5. Delete folder → POST /folders/:id/delete

## File Upload System

- Upload files inside a folder
- Stored using Multer middleware
- Files linked to folder in database
- Download access via file route

## Share System

1. Generate shareable link for folder
2. Expiration options:
24 hours
1 day
3 days
7 days
3. Public access via /share/:token

## Key Learning Highlights

This project demonstrates:

1. Authentication with Passport.js sessions
2. Database relations using Prisma
3. File upload handling (Multer)
4. Secure session storage in PostgreSQL
5. Server-side rendering with EJS
6. Full CRUD operations (folders + files)
7. Share link generation with expiry logic

## Future Improvements
Drag & drop uploads
File previews (images, PDFs)
REST API version
React frontend upgrade

👤 Author

Built by Mansur
Focused on backend development and fullstack JavaScript systems.
