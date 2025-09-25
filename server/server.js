const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Path to users data file
const usersFilePath = path.join(__dirname, "data", "users.json");

// Helper function to read users from JSON file
const readUsers = () => {
  try {
    const data = fs.readFileSync(usersFilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading users file:", error);
    return [];
  }
};

// Helper function to write users to JSON file
const writeUsers = (users) => {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
    return true;
  } catch (error) {
    console.error("Error writing users file:", error);
    return false;
  }
};

// Routes

// GET /api/users - Get all users
app.get("/api/users", (req, res) => {
  const users = readUsers();
  res.json(users);
});

// GET /api/users/:id - Get user by ID
app.get("/api/users/:id", (req, res) => {
  const users = readUsers();
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json(user);
});

// POST /api/users - Create new user
app.post("/api/users", (req, res) => {
  const body = req.body;
  const { name, email, age, city } = body;

  if (!name || !email || !age || !city) {
    return res.status(400).json({ message: "All fields are required" });
  }

  console.log(body);

  const newId = uuidv4();
  const newUser = { id: newId, name, email, age, city };
  const users = readUsers();
  users.push(newUser);
  writeUsers(users);
  res.status(201).json(newUser);
  // TODO: Implement POST logic here
  // 1. Get users from readUsers()
  // 2. Extract data from req.body (name, email, age, city)
  // 3. Validate required fields
  // 4. Generate new ID
  // 5. Create new user object
  // 6. Add to users array
  // 7. Save with writeUsers()
  // 8. Return response (201 for success, 400 for validation error, 500 for server error) .json({ message: "POST endpoint not implemented yet - practice time!" });
});

// PUT /api/users/:id - Update user
app.put("/api/users/:id", (req, res) => {
  const { body } = req;
  const { id } = req.params;
  const { name, city, age, email } = body;
  const users = readUsers();
  if (!users.find((user) => user.id !== id)) {
    return res.status(500).json({ message: "User not found" });
  }

  if (!name || !email || !age || !city) {
    return res.status(500).json({ message: "All feilds are required" });
  }
  const userIndex = users.findIndex((user) => user.id === id);

  users[userIndex] = { id, name, city, age, email };

  writeUsers(users);
  res.status(200).json(users[userIndex]);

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

  res
    .status(501)
    .json({ message: "PUT endpoint not implemented yet - practice time!" });
});

// DELETE /api/users/:id - Delete user
app.delete("/api/users/:id", (req, res) => {
  const { id } = req.params;
  const users = readUsers();
  if (!users.find((user) => user.id !== id)) {
    return res.status(500).json({ message: "User not found" });
  }

  const userIndex = users.findIndex((user) => user.id === id);
  users.splice(userIndex, 1);
  writeUsers(users);
  res.status(200).json({ message: "User deleted successfully" });

  // TODO: Implement DELETE logic here
  // 1. Get users from readUsers()
  // 2. Get user ID from req.params.id
  // 3. Find user index in array
  // 4. Check if user exists (return 404 if not)
  // 5. Remove user from array (use splice or filter)
  // 6. Save with writeUsers()
  // 7. Return success message (200 for success, 404 for not found, 500 for server error)

  res
    .status(501)
    .json({ message: "DELETE endpoint not implemented yet - practice time!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
