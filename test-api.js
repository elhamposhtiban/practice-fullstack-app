// Simple API test script
// Run with: node test-api.js (after installing dependencies)

const axios = require("axios");

const API_BASE = "http://localhost:5000/api";

async function testAPI() {
  console.log("🧪 Testing User Management API...\n");

  try {
    // Test 1: Get all users
    console.log("1️⃣ Testing GET /api/users");
    const getUsersResponse = await axios.get(`${API_BASE}/users`);
    console.log(`✅ Found ${getUsersResponse.data.length} users`);
    console.log("Sample user:", getUsersResponse.data[0]);
    console.log("");

    // Test 2: Get user by ID
    console.log("2️⃣ Testing GET /api/users/1");
    const getUserResponse = await axios.get(`${API_BASE}/users/1`);
    console.log("✅ User found:", getUserResponse.data.name);
    console.log("");

    // Test 3: Create new user
    console.log("3️⃣ Testing POST /api/users");
    const newUser = {
      name: "Test User",
      email: "test@example.com",
      age: 25,
      city: "Test City",
    };
    const createResponse = await axios.post(`${API_BASE}/users`, newUser);
    console.log("✅ User created:", createResponse.data.name);
    const newUserId = createResponse.data.id;
    console.log("");

    // Test 4: Update user
    console.log("4️⃣ Testing PUT /api/users/" + newUserId);
    const updatedUser = {
      name: "Updated Test User",
      email: "updated@example.com",
      age: 26,
      city: "Updated City",
    };
    const updateResponse = await axios.put(
      `${API_BASE}/users/${newUserId}`,
      updatedUser
    );
    console.log("✅ User updated:", updateResponse.data.name);
    console.log("");

    // Test 5: Delete user
    console.log("5️⃣ Testing DELETE /api/users/" + newUserId);
    await axios.delete(`${API_BASE}/users/${newUserId}`);
    console.log("✅ User deleted successfully");
    console.log("");

    console.log(
      "🎉 All API tests passed! Your CRUD boilerplate is working perfectly."
    );
  } catch (error) {
    console.error("❌ Test failed:", error.response?.data || error.message);
    console.log("\n💡 Make sure the server is running: npm run server");
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testAPI();
}

module.exports = testAPI;
