# API Documentation - Complete CRUD Boilerplate

## Server Endpoints Overview

Your Express server (`server/server.js`) provides a complete CRUD API for user management:

## 📋 **GET Operations**

### Get All Users

```http
GET /api/users
```

**Response:**

```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john.doe@example.com",
    "age": 28,
    "city": "New York"
  }
  // ... more users
]
```

### Get User by ID

```http
GET /api/users/:id
```

**Response:**

```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john.doe@example.com",
  "age": 28,
  "city": "New York"
}
```

**Error Response (404):**

```json
{
  "message": "User not found"
}
```

## ➕ **POST Operation (Create)**

### Create New User

```http
POST /api/users
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "age": 32,
  "city": "Los Angeles"
}
```

**Success Response (201):**

```json
{
  "id": 6,
  "name": "Jane Smith",
  "email": "jane.smith@example.com",
  "age": 32,
  "city": "Los Angeles"
}
```

**Error Response (400):**

```json
{
  "message": "All fields are required"
}
```

## ✏️ **PUT Operation (Update)**

### Update Existing User

```http
PUT /api/users/:id
Content-Type: application/json
```

**Request Body:**

```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 29,
  "city": "Chicago"
}
```

**Success Response (200):**

```json
{
  "id": 1,
  "name": "John Updated",
  "email": "john.updated@example.com",
  "age": 29,
  "city": "Chicago"
}
```

**Error Responses:**

- **404:** `{"message": "User not found"}`
- **400:** `{"message": "All fields are required"}`

## 🗑️ **DELETE Operation**

### Delete User

```http
DELETE /api/users/:id
```

**Success Response (200):**

```json
{
  "message": "User deleted successfully"
}
```

**Error Response (404):**

```json
{
  "message": "User not found"
}
```

## 🔧 **Server Features**

### Data Storage

- Uses JSON file (`server/data/users.json`) for persistence
- Automatically generates unique IDs
- Handles file read/write operations safely

### Validation

- **Required fields:** name, email, age, city
- **Age validation:** Must be a valid number
- **Email validation:** Basic email format check (frontend)

### Error Handling

- **400 Bad Request:** Missing required fields
- **404 Not Found:** User doesn't exist
- **500 Internal Server Error:** File system errors

### CORS Support

- Enabled for frontend communication
- Allows requests from `http://localhost:3000`

## 🧪 **Testing Your API**

### Using curl:

```bash
# Test all endpoints
curl http://localhost:5000/api/users
curl http://localhost:5000/api/users/1
curl -X POST http://localhost:5000/api/users -H "Content-Type: application/json" -d '{"name":"Test","email":"test@test.com","age":25,"city":"Test"}'
curl -X PUT http://localhost:5000/api/users/1 -H "Content-Type: application/json" -d '{"name":"Updated","email":"updated@test.com","age":26,"city":"Updated"}'
curl -X DELETE http://localhost:5000/api/users/1
```

### Using the test script:

```bash
node test-api.js
```

## 🚀 **Ready to Use**

Your server boilerplate includes:

- ✅ Complete CRUD operations
- ✅ Input validation
- ✅ Error handling
- ✅ Data persistence
- ✅ CORS configuration
- ✅ RESTful API design

The frontend is fully connected and functional with all these endpoints!
