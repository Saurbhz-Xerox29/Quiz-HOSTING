# 🎯 Quiz Application

A full-stack quiz application built with **React** and **Node.js** that enables teachers to create quizzes and students to attempt them with instant scoring and results tracking.

## ✨ Features

### For Teachers
- 📝 Create quizzes with multiple questions
- ✏️ Add multiple options for each question
- ✅ Set correct answers for automatic grading
- 🔐 Secure teacher-only quiz creation with role-based access control

### For Students
- 📚 View all available quizzes
- 🚀 One-click quiz start
- ✍️ Answer questions with a clean, intuitive interface
- 🏆 Instant scoring upon submission
- 📊 View attempt history and results
- 🔒 One attempt per quiz to prevent retakes

### Security & Authentication
- 🔐 JWT-based authentication
- 🔑 Secure password hashing with bcrypt
- 👥 Role-based access control (Teacher/Student)
- 🛡️ Protected API routes with middleware

## 🛠️ Technology Stack

### Frontend
- **React** (v19.2.0) - UI library
- **React Router DOM** (v7.11.0) - Client-side routing
- **Axios** (v1.13.2) - HTTP client
- **Vite** (v7.2.4) - Build tool & dev server
- **CSS3** - Styling with modern design

### Backend
- **Node.js** with **Express** (v5.2.1) - Server framework
- **MongoDB** with **Mongoose** (v9.1.1) - Database
- **JWT** (jsonwebtoken v9.0.3) - Authentication
- **bcryptjs** (v3.0.3) - Password hashing
- **CORS** (v2.8.5) - Cross-origin resource sharing
- **dotenv** (v17.2.3) - Environment variables

## 📁 Project Structure

```
Quiz-HOSTING/
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── api/              # API service files
│   │   │   ├── axios.js      # Axios instance with interceptors
│   │   │   ├── auth.api.js   # Authentication APIs
│   │   │   ├── quiz.api.js   # Quiz APIs
│   │   │   └── attempt.api.js # Attempt APIs
│   │   ├── auth/             # Authentication utilities
│   │   │   └── auth.service.js
│   │   ├── components/       # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── QuizCard.jsx
│   │   ├── context/          # React Context
│   │   │   └── AuthContext.jsx
│   │   ├── pages/            # Page components
│   │   │   ├── Landing.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── StudentDashboard.jsx
│   │   │   ├── TeacherDashboard.jsx
│   │   │   ├── QuizAttempt.jsx
│   │   │   └── Results.jsx
│   │   ├── styles/           # CSS files
│   │   │   ├── landing.css
│   │   │   ├── auth.css
│   │   │   └── Dashboard.css
│   │   ├── App.jsx           # Main app component with routes
│   │   ├── main.jsx          # App entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                    # Backend Node.js application
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── controllers/          # Route controllers
│   │   ├── auth.controller.js
│   │   ├── quiz.controller.js
│   │   └── attempt.controller.js
│   ├── middleware/           # Custom middleware
│   │   ├── auth.middleware.js
│   │   └── role.middleware.js
│   ├── models/               # Mongoose models
│   │   ├── User.js
│   │   ├── Quiz.js
│   │   └── Attempt.js
│   ├── routes/               # API routes
│   │   ├── auth.routes.js
│   │   ├── quiz.routes.js
│   │   └── attempt.routes.js
│   ├── server.js             # Server entry point
│   └── package.json
│
└── .gitignore
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** (v16 or higher)
- **MongoDB** (local or MongoDB Atlas)
- **npm** or **yarn**

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Quiz-HOSTING
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/quiz-app
# OR use MongoDB Atlas:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/quiz-app

JWT_SECRET=your_super_secret_jwt_key_here_change_this_in_production
```

Start the backend server:

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

Server will run on `http://localhost:5000`

### 3. Frontend Setup

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (default Vite port)

## 🌐 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |

**Register Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "role": "student" // or "teacher"
}
```

**Login Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "id": "user_id",
  "email": "user@example.com",
  "role": "student",
  "token": "jwt_token_here"
}
```

### Quiz Routes (`/api/quizzes`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Create a new quiz | Teacher only |
| GET | `/` | Get all quizzes (without answers) | Authenticated |
| GET | `/:id` | Get single quiz (without answers) | Authenticated |

**Create Quiz Request Body:**
```json
{
  "title": "JavaScript Basics",
  "description": "Test your JavaScript knowledge",
  "questions": [
    {
      "question": "What is JavaScript?",
      "options": ["Programming Language", "Framework", "Library", "Database"],
      "correctAnswer": "Programming Language"
    }
  ]
}
```

### Attempt Routes (`/api/attempts`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Submit quiz attempt | Student only |
| GET | `/my` | Get user's attempt history | Student only |

**Submit Attempt Request Body:**
```json
{
  "quizId": "quiz_id_here",
  "answers": [
    {
      "questionId": "question_id_here",
      "selectedOption": "Programming Language"
    }
  ]
}
```

**Submit Response:**
```json
{
  "message": "Quiz submitted successfully",
  "score": 8,
  "totalQuestions": 10,
  "attempt": { ... }
}
```

## 📊 Database Models

### User Model
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  role: String (enum: ["teacher", "student"], required),
  timestamps: true
}
```

### Quiz Model
```javascript
{
  title: String (required),
  description: String,
  createdBy: ObjectId (ref: User, required),
  questions: [
    {
      question: String (required),
      options: [String] (min 2, required),
      correctAnswer: String (required)
    }
  ],
  timestamps: true
}
```

### Attempt Model
```javascript
{
  student: ObjectId (ref: User, required),
  quiz: ObjectId (ref: Quiz, required),
  answers: [
    {
      questionId: ObjectId (required),
      selectedOption: String (required),
      isCorrect: Boolean
    }
  ],
  score: Number (default: 0),
  timestamps: true
}
```

## 🎮 Usage Guide

### For Teachers

1. **Register** as a teacher
   - Go to `/register`
   - Select "Teacher" role
   - Provide email and password

2. **Create Quizzes**
   - Login to your dashboard
   - Fill in quiz title and description
   - Add questions with multiple options
   - Select the correct answer for each question
   - Click "Create Quiz"

### For Students

1. **Register** as a student
   - Go to `/register`
   - Select "Student" role
   - Provide email and password

2. **Take Quizzes**
   - Login to view available quizzes
   - Click "Start Quiz" on any quiz
   - Answer all questions
   - Submit to see your score

3. **View Results**
   - Navigate to Results page
   - See your score for each attempted quiz
   - Note: You can only attempt each quiz once

## 🔒 Authentication Flow

1. **User Registration/Login**
   - User submits credentials
   - Backend validates and hashes password
   - JWT token generated and returned

2. **Token Storage**
   - Token stored in localStorage
   - User data stored in AuthContext

3. **API Requests**
   - Axios interceptor automatically attaches token
   - Format: `Authorization: Bearer <token>`

4. **Protected Routes**
   - Backend middleware verifies JWT
   - Checks user role for authorization
   - Attaches user info to request

## 🎨 Key Features Implementation

### Authentication Context
- Global state management for user authentication
- Persists login state using localStorage
- Provides login/logout functions to all components

### Role-Based Access
- Teacher-only quiz creation
- Student-only quiz attempts
- Middleware enforces role restrictions

### One Attempt Per Quiz
- Backend checks for existing attempts
- Prevents duplicate submissions
- Returns error if quiz already attempted

### Automatic Scoring
- Compares student answers with correct answers
- Calculates score server-side
- Returns immediate results

### Responsive UI
- Mobile-friendly design
- Modern glassmorphism effects
- Smooth animations and transitions
- Dark theme with gradient backgrounds

## 🚧 Future Enhancements

- [ ] Timer for quizzes
- [ ] Question bank management
- [ ] Quiz categories/tags
- [ ] Leaderboard system
- [ ] Detailed analytics for teachers
- [ ] Export results to PDF/Excel
- [ ] Question randomization
- [ ] Multiple quiz attempts with best score tracking
- [ ] Rich text editor for questions
- [ ] Image support in questions

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Contributing

Contributions, issues, and feature requests are welcome!

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by online learning platforms
- Designed for educational purposes

---

**Happy Learning! 🎓**
