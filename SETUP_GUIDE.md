# Setup Guide - User Management Fullstack App

## Prerequisites Installation

### Install Node.js and npm

**For macOS:**

```bash
# Using Homebrew (recommended)
brew install node

# Or download from https://nodejs.org/
```

**For Windows:**

- Download from https://nodejs.org/
- Choose the LTS version

**For Linux (Ubuntu/Debian):**

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

## Project Setup

### 1. Install Dependencies

```bash
# From the root directory
npm run install-all
```

### 2. Run the Application

```bash
# Start both frontend and backend
npm run dev
```

This will start:

- **Backend**: http://localhost:5000
- **Frontend**: http://localhost:3000

### 3. Alternative: Run Separately

```bash
# Backend only
npm run server

# Frontend only (in another terminal)
npm run client
```

## Complete Server-Side CRUD Boilerplate

Your server (`server/server.js`) already includes all CRUD operations:

### 📋 **GET Operations**

```javascript
// Get all users
GET /api/users

// Get user by ID
GET /api/users/:id
```

### ➕ **POST Operation (Create)**

```javascript
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 28,
  "city": "New York"
}
```

### ✏️ **PUT Operation (Update)**

```javascript
PUT /api/users/:id
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 29,
  "city": "Los Angeles"
}
```

### 🗑️ **DELETE Operation**

```javascript
DELETE /api/users/:id
```

## Testing the API

### Using curl:

```bash
# Get all users
curl http://localhost:5000/api/users

# Get user by ID
curl http://localhost:5000/api/users/1

# Create new user
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25,"city":"Test City"}'

# Update user
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@example.com","age":30,"city":"Updated City"}'

# Delete user
curl -X DELETE http://localhost:5000/api/users/1
```

### Using Postman:

1. Import the collection or create requests manually
2. Set base URL: `http://localhost:5000/api`
3. Test all endpoints

## What You Have

✅ **Complete CRUD API** with all operations
✅ **Frontend connected** to backend
✅ **Form validation** on both sides
✅ **Error handling** and success messages
✅ **Mock data** with 5 sample users
✅ **Responsive UI** with modern design
✅ **Real-time updates** in the frontend

## File Structure

```
practice-fullstack-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # All React components
│   │   ├── App.js          # Main app with API calls
│   │   └── ...
│   └── package.json
├── server/                 # Express backend
│   ├── data/
│   │   └── users.json      # Mock data (5 users)
│   ├── server.js           # Complete CRUD API
│   └── package.json
└── package.json            # Root with scripts
```

## Next Steps for Practice

1. **Install Node.js** from https://nodejs.org/
2. **Run the app** with `npm run install-all` then `npm run dev`
3. **Test all CRUD operations** in the browser
4. **Practice backend modifications**:
   - Add database integration (MongoDB, PostgreSQL)
   - Add authentication/authorization
   - Add input sanitization
   - Add pagination
   - Add search/filtering

The boilerplate is complete and ready to use! 🚀
