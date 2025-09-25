# Frontend ↔ Backend Connection Explained

## 🔗 **How They Connect**

```
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React)                            │
│                    Port: 3000                                  │
├─────────────────────────────────────────────────────────────────┤
│  App.tsx                                                        │
│  ├── API_BASE_URL = "http://localhost:3001/api"                │
│  ├── fetchUsers() → axios.get("/api/users")                    │
│  ├── addUser() → axios.post("/api/users", data)                │
│  ├── updateUser() → axios.put("/api/users/:id", data)          │
│  └── deleteUser() → axios.delete("/api/users/:id")             │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP Requests
                                │ (GET, POST, PUT, DELETE)
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND (Express)                           │
│                    Port: 3001                                  │
├─────────────────────────────────────────────────────────────────┤
│  server.js                                                     │
│  ├── app.get("/api/users") → readUsers() → users.json         │
│  ├── app.post("/api/users") → writeUsers() → users.json       │
│  ├── app.put("/api/users/:id") → updateUser() → users.json    │
│  └── app.delete("/api/users/:id") → deleteUser() → users.json │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ JSON Response
                                │ (Array of users, success messages)
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DATA STORAGE                                │
│                    server/data/users.json                      │
├─────────────────────────────────────────────────────────────────┤
│  [                                                             │
│    {"id": 1, "name": "John Doe", "email": "...", ...},        │
│    {"id": 2, "name": "Jane Smith", "email": "...", ...},      │
│    ...                                                         │
│  ]                                                             │
└─────────────────────────────────────────────────────────────────┘
```

## 📋 **Step-by-Step Data Flow**

### **1. App Loads (GET Users)**

```
Frontend: App.tsx
    ↓ useEffect() runs
    ↓ fetchUsers() called
    ↓ axios.get("http://localhost:3001/api/users")
    ↓
Backend: server.js
    ↓ app.get("/api/users") receives request
    ↓ readUsers() reads from users.json
    ↓ res.json(users) sends response
    ↓
Frontend: App.tsx
    ↓ response.data received
    ↓ setUsers(response.data) updates state
    ↓ React re-renders with users
    ↓ UserList component displays users
```

### **2. Add User (POST)**

```
Frontend: UserForm.tsx
    ↓ User fills form and submits
    ↓ onAddUser(formData) called
    ↓ axios.post("http://localhost:3001/api/users", formData)
    ↓
Backend: server.js
    ↓ app.post("/api/users") receives request
    ↓ Extract data from req.body
    ↓ Generate new ID
    ↓ Add to users array
    ↓ writeUsers(users) saves to JSON
    ↓ res.status(201).json(newUser) sends response
    ↓
Frontend: App.tsx
    ↓ response.data received
    ↓ setUsers([...users, response.data]) adds to state
    ↓ React re-renders with new user
```

## 🔧 **Key Connection Points**

### **1. API Base URL**

```typescript
// client/src/App.tsx
const API_BASE_URL = "http://localhost:3001/api";
```

This tells the frontend where to send requests.

### **2. HTTP Methods**

```typescript
// Frontend makes these calls:
axios.get(`${API_BASE_URL}/users`); // GET all users
axios.post(`${API_BASE_URL}/users`, data); // POST new user
axios.put(`${API_BASE_URL}/users/${id}`, data); // PUT update user
axios.delete(`${API_BASE_URL}/users/${id}`); // DELETE user
```

### **3. Backend Routes**

```javascript
// server.js handles these routes:
app.get("/api/users", ...)      // Handle GET requests
app.post("/api/users", ...)     // Handle POST requests
app.put("/api/users/:id", ...)  // Handle PUT requests
app.delete("/api/users/:id", ...) // Handle DELETE requests
```

### **4. CORS Configuration**

```javascript
// server.js
app.use(cors()); // Allows frontend (port 3000) to call backend (port 3001)
```

## 🧪 **Test the Connection**

### **1. Test Backend Directly**

```bash
curl http://localhost:3001/api/users
# Should return JSON array of users
```

### **2. Test Frontend**

- Open http://localhost:3000
- Check browser dev tools → Network tab
- Look for requests to `/api/users`

### **3. Check Console**

- Open browser dev tools → Console
- Look for any error messages about failed API calls

## 🎯 **Why This Works**

1. **Different Ports**: Frontend (3000) and Backend (3001) run on different ports
2. **HTTP Protocol**: Standard web communication protocol
3. **JSON Format**: Both sides speak the same data format
4. **CORS**: Backend allows cross-origin requests from frontend
5. **Axios**: Frontend library handles HTTP requests easily
6. **React State**: Frontend updates UI when data changes

## 🚨 **Common Issues**

1. **Backend not running**: Frontend shows "Failed to fetch users"
2. **Wrong port**: Check API_BASE_URL matches server port
3. **CORS errors**: Backend needs `app.use(cors())`
4. **Network issues**: Check both servers are running

## 🎉 **Current Status**

✅ **Backend running** on port 3001
✅ **Frontend running** on port 3000  
✅ **API working** - returns user data
✅ **Connection established** - frontend can call backend

Your app should now be working! Open http://localhost:3000 to see the users rendered.
