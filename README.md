# UserManager API

A REST API for user authentication and management with a dashboard frontend.

## Features

- User registration and login with JWT authentication
- Password hashing with bcryptjs
- Admin dashboard to view and manage users
- Responsive design

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MySQL database

### Installation

1. Clone the repository
2. Navigate to the backend directory: `cd backend`
3. Install dependencies: `npm install`
4. Create a MySQL database using the provided `database.sql` file
5. Update the `.env` file with your database credentials and JWT secret
6. Start the server: `npm start` or `npm run dev` for development
7. Open the frontend in a browser by opening `frontend/index.html`

### API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/users` - Get all users (admin only)
- `DELETE /api/users/:id` - Delete a user (admin only)

### Default Admin Account

- Email: admin@example.com
- Password: admin123

## Technologies Used

- Backend: Node.js, Express.js, JWT, bcryptjs, MySQL
- Frontend: HTML, CSS, JavaScript
