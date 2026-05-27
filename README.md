# University Information System

A full-stack web application built using **Node.js**, **Express.js**, and **React.js** that allows users to view University Directory data including Students, Courses, and Faculty members through dynamic API calls.

---

# 📌 Objective

This project demonstrates:

- Creating multiple REST API routes using Express
- Using CORS middleware
- Connecting React frontend with Node.js backend
- Fetching and displaying dynamic data
- Using React state management
- Conditional rendering based on data type

---

# 🛠️ Technologies Used

## Backend
- Node.js
- Express.js
- CORS

## Frontend
- React.js
- JavaScript
- CSS

---

# 📂 Project Structure

```bash
project-folder/
│
├── server/
│   ├── package.json
│   └── server.js
│
├── client/
│   ├── package.json
│   └── src/
│       ├── App.js
│       ├── App.css
│       └── index.js
│
└── README.md
```

---

# 🚀 Features

✅ Multiple API Routes  
✅ Dynamic Data Fetching  
✅ React State Management  
✅ Conditional Rendering  
✅ CORS Enabled Backend  
✅ Interactive Dashboard UI  
✅ Single Dynamic Fetch Function  
✅ Real-time UI Updates

---

# ⚙️ Backend Setup

## 1️⃣ Create Server Folder

```bash
mkdir server
cd server
```

---

## 2️⃣ Initialize Node Project

```bash
npm init -y
```

---

## 3️⃣ Install Dependencies

```bash
npm install express cors
```

---


# ▶️ Run Backend Server

```bash
node server.js
```

You should see:

```bash
Server running on port 5000
```

---

# ⚛️ Frontend Setup

## 1️⃣ Create React App

```bash
npx create-react-app client
```

---

## 2️⃣ Navigate to Client Folder

```bash
cd client
```

---

## 3️⃣ Start React App

```bash
npm start
```

---


# 📡 API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/api/students` | Returns students data |
| GET | `/api/courses` | Returns courses data |
| GET | `/api/faculty` | Returns faculty data |

---

# 🧠 React State Variables

| State Variable | Purpose |
|----------------|---------|
| `data` | Stores fetched list data |
| `category` | Tracks selected category |

---

# 🔄 Dynamic Fetch Function

A single reusable function handles all API requests:

```javascript
fetchData("students");
fetchData("courses");
fetchData("faculty");
```

This avoids duplicate code and makes the application cleaner.

---

# 🎯 Expected Behavior

## Initial Screen
- Displays heading
- Shows three buttons
- Displays "Select a category"

## On Clicking "Show Students"
- Fetches student data
- Displays names and majors

## On Clicking "Show Courses"
- Replaces old data
- Displays course titles and credits

## On Clicking "Show Faculty"
- Displays faculty names and departments

---

# 🧪 Testing Instructions

## Backend Testing

Open browser or Postman:

```bash
http://localhost:5000/api/students
```

```bash
http://localhost:5000/api/courses
```

```bash
http://localhost:5000/api/faculty
```

---

# 📌 Important Concepts Covered

- REST APIs
- Express Routing
- CORS Middleware
- React Hooks (`useState`)
- Fetch API
- Conditional Rendering
- Dynamic UI Updates

---

# ❌ Common Errors

## CORS Error
Make sure backend includes:

```javascript
app.use(cors());
```

---

## Port Error
Ensure backend runs on:

```bash
PORT 5000
```

---

## Fetch Failed
Check:
- Backend server is running
- Correct URL is used
- Internet/browser permissions

---

# ⭐ Future Improvements

- Add Search Feature
- Add Loading Spinner
- Add Database Integration
- Add Student Details Page
- Use React Router
- Add Dark Mode

---

# 👨‍💻 Author

Developed as part of Lab 18 Assignment - Multi-Route Directory System.

---

# 📜 License

This project is for educational purposes.
