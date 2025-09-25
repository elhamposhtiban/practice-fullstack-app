# Practice Guide - Implement CRUD Operations

## 🎯 Your Mission

You have a complete React frontend and a partially implemented Express backend. Your job is to implement the **POST**, **PUT**, and **DELETE** endpoints in `server/server.js`.

## 📋 What's Already Done

✅ **GET endpoints** - Fully implemented
✅ **Helper functions** - `readUsers()` and `writeUsers()`
✅ **Frontend** - Complete React app with all UI
✅ **Mock data** - 5 sample users in `users.json`

## 🚧 What You Need to Implement

### 1. **POST /api/users** - Create New User

**Location:** Lines 60-72 in `server/server.js`

**Your task:**

```javascript
app.post("/api/users", (req, res) => {
  // TODO: Implement POST logic here
  // 1. Get users from readUsers()
  // 2. Extract data from req.body (name, email, age, city)
  // 3. Validate required fields
  // 4. Generate new ID
  // 5. Create new user object
  // 6. Add to users array
  // 7. Save with writeUsers()
  // 8. Return response (201 for success, 400 for validation error, 500 for server error)
});
```

**Expected behavior:**

- Accept user data from frontend
- Validate all fields are present
- Generate unique ID
- Add to users array
- Save to JSON file
- Return new user with 201 status

### 2. **PUT /api/users/:id** - Update User

**Location:** Lines 75-88 in `server/server.js`

**Your task:**

```javascript
app.put("/api/users/:id", (req, res) => {
  // TODO: Implement PUT logic here
  // 1. Get users from readUsers()
  // 2. Get user ID from req.params.id
  // 3. Find user index in array
  // 4. Check if user exists (return 404 if not)
  // 5. Extract data from req.body (name, email, age, city)
  // 6. Validate required fields
  // 7. Update user object
  // 8. Save with writeUsers()
  // 9. Return updated user (200 for success, 400 for validation error, 404 for not found, 500 for server error)
});
```

**Expected behavior:**

- Find user by ID
- Update user data
- Validate all fields
- Save changes
- Return updated user

### 3. **DELETE /api/users/:id** - Delete User

**Location:** Lines 91-102 in `server/server.js`

**Your task:**

```javascript
app.delete("/api/users/:id", (req, res) => {
  // TODO: Implement DELETE logic here
  // 1. Get users from readUsers()
  // 2. Get user ID from req.params.id
  // 3. Find user index in array
  // 4. Check if user exists (return 404 if not)
  // 5. Remove user from array (use splice or filter)
  // 6. Save with writeUsers()
  // 7. Return success message (200 for success, 404 for not found, 500 for server error)
});
```

**Expected behavior:**

- Find user by ID
- Remove from users array
- Save changes
- Return success message

## 🛠️ Helper Functions Available

```javascript
// Read all users from JSON file
const users = readUsers();

// Write users back to JSON file
const success = writeUsers(users);
```

## 🧪 Testing Your Implementation

### 1. Start the servers:

```bash
npm run dev
```

### 2. Test in browser:

- Go to http://localhost:3000
- Try adding a new user
- Try editing an existing user
- Try deleting a user

### 3. Test with curl:

```bash
# Test POST
curl -X POST http://localhost:5000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","age":25,"city":"Test City"}'

# Test PUT
curl -X PUT http://localhost:5000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Name","email":"updated@example.com","age":30,"city":"Updated City"}'

# Test DELETE
curl -X DELETE http://localhost:5000/api/users/1
```

## 💡 Hints

### For POST:

- Use `Math.max(...users.map(u => u.id)) + 1` for new ID
- Return `res.status(201).json(newUser)` on success
- Return `res.status(400).json({message: "All fields are required"})` for validation error

### For PUT:

- Use `users.findIndex(u => u.id === userId)` to find user
- Return `res.status(404).json({message: "User not found"})` if not found
- Use spread operator to update: `{...users[userIndex], name, email, age, city}`

### For DELETE:

- Use `users.splice(userIndex, 1)` to remove user
- Return `res.json({message: "User deleted successfully"})` on success

## 🎉 Success Criteria

When you're done, you should be able to:

- ✅ Add new users from the frontend
- ✅ Edit existing users from the frontend
- ✅ Delete users from the frontend
- ✅ See real-time updates in the UI
- ✅ Handle validation errors properly

## 🚀 Ready to Code!

Open `server/server.js` and start implementing! The frontend is ready and waiting for your backend implementation.
