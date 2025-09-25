# Practice Fullstack App - User Management System

A fullstack application built with React frontend and Express backend for practicing user management operations (CRUD).

## Features

- **Frontend (React)**:

  - Display list of users in a responsive grid layout
  - Add new users with form validation
  - Edit existing users with modal form
  - Delete users with confirmation
  - Real-time updates and error handling
  - Modern, responsive UI design

- **Backend (Express)**:
  - RESTful API endpoints for user operations
  - JSON file-based data storage
  - CORS enabled for frontend communication
  - Input validation and error handling
  - Mock data with 5 sample users

## Project Structure

```
practice-fullstack-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── UserForm.js
│   │   │   ├── UserList.js
│   │   │   ├── UserCard.js
│   │   │   └── EditUserModal.js
│   │   ├── App.js          # Main App component
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── server/                 # Express backend
│   ├── data/
│   │   └── users.json      # Mock user data
│   ├── server.js           # Express server
│   └── package.json
└── package.json            # Root package.json with scripts
```

## API Endpoints

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. **Install all dependencies**:

   ```bash
   npm run install-all
   ```

2. **Start both frontend and backend**:

   ```bash
   npm run dev
   ```

   This will start:

   - Backend server on `http://localhost:3001`
   - Frontend React app on `http://localhost:3000`

### Alternative: Run separately

**Backend only**:

```bash
npm run server
```

**Frontend only**:

```bash
npm run client
```

## Usage

1. Open your browser and go to `http://localhost:3000`
2. You'll see the user management interface with 5 pre-loaded users
3. **Add User**: Fill out the form at the top and click "Add User"
4. **Edit User**: Click the "Edit" button on any user card
5. **Delete User**: Click the "Delete" button and confirm

## Technologies Used

### Frontend

- React 18
- Axios for API calls
- CSS3 for styling
- Modern ES6+ JavaScript

### Backend

- Express.js
- CORS middleware
- Body-parser middleware
- File system for data persistence

## Development Notes

- The backend uses a JSON file (`server/data/users.json`) for data storage
- Frontend includes form validation for all inputs
- Error handling and success messages are implemented
- The app is fully responsive and works on mobile devices
- All CRUD operations are functional and connected between frontend and backend

## Next Steps for Practice

The frontend is fully functional with the backend. To practice backend development:

1. **Implement database integration** (MongoDB, PostgreSQL, etc.)
2. **Add authentication and authorization**
3. **Implement input sanitization and security measures**
4. **Add pagination for large user lists**
5. **Implement search and filtering functionality**
6. **Add user profile images**
7. **Implement data validation middleware**

## Troubleshooting

- Make sure both servers are running (backend on port 5000, frontend on port 3000)
- Check browser console for any errors
- Ensure all dependencies are installed with `npm run install-all`
- If you get CORS errors, make sure the backend server is running
