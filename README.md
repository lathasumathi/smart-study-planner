# Smart Study Planner – MERN Stack

A full-stack web application that helps students organise their study schedules, set study reminders and track their daily learning progress.

---

## 1. Project Overview

### Project Title
**Build a Smart Study Planner Using the MERN Stack**

### Description

Smart Study Planner is a web-based application developed using the MERN Stack (MongoDB, Express.js, React.js and Node.js).

The application helps students manage their study activities by creating study sessions, scheduling study dates, setting reminder times and tracking completed sessions.

Each student can register and log in to their account. Students can manage their own study sessions, mark sessions as completed or pending, and monitor their daily learning progress through a dashboard.

### Problem Statement

Many students find it difficult to organise their study schedules while preparing for examinations and learning different subjects.

Managing multiple subjects, remembering study timings and tracking completed topics can become challenging.

Smart Study Planner provides a simple platform to organise study activities and monitor learning progress.

### Project Objective

- Apply MERN Stack development concepts.
- Create a secure user authentication system.
- Allow students to manage study sessions.
- Display reminders for upcoming and overdue sessions.
- Track daily study progress.
- Use AI tools responsibly during development.

### Target Users

Students who want to organise their study schedules and monitor their learning activities.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| MongoDB | Database management |
| MongoDB Atlas | Cloud database hosting |
| Express.js | Backend web framework |
| React.js | Frontend user interface |
| Node.js | JavaScript runtime |
| Mongoose | MongoDB object modelling |
| Bootstrap | Frontend styling |
| JavaScript | Application functionality |
| HTML | Web page structure |
| CSS | Styling |
| Fetch API | Communication between frontend and backend |
| bcrypt | Password hashing |
| JSON Web Token (JWT) | User authentication |
| Postman | API testing |
| Visual Studio Code | Code editor |

---

## 3. Main Application Features

### 3.1 User Registration

- New students can create an account.
- Registration requires name, email and password.
- Form validation checks required fields.
- Passwords are hashed using bcrypt before being stored in MongoDB.

### 3.2 User Login

- Registered students can log in using their email and password.
- The backend verifies the password.
- JWT authentication is used to identify authenticated users.

### 3.3 User Logout

- Students can log out of their accounts.
- The authentication token and user details are removed from localStorage.
- The application redirects the user to the Login page.

### 3.4 Study Session Management

Students can:

- Add new study sessions.
- View all their study sessions.
- Edit existing study sessions.
- Delete study sessions.
- Mark sessions as Completed.
- Change Completed sessions back to Pending.

### 3.5 Dashboard

The dashboard displays:

- Today's study sessions.
- Total study sessions scheduled for today.
- Completed sessions.
- Pending sessions.
- Completed study minutes.
- Due Now reminders.
- Overdue reminders.
- All saved study sessions.

### 3.6 Reminder System

The application displays reminders inside the dashboard.

**Due Now:** Highlights a pending study session when its scheduled reminder time has arrived.

**Overdue:** Highlights a pending study session scheduled for an earlier date.

Note: Email, SMS and push notifications are not included in this project.

### 3.7 Daily Progress Tracking

The dashboard provides a summary of the student's learning progress.

It includes:

- Completed sessions.
- Total sessions scheduled for today.
- Pending sessions.
- Total completed study minutes.

### 3.8 Protected Pages

- Dashboard and study session APIs require authentication.
- JWT tokens are used to verify logged-in users.
- Each student can access only their own study sessions.

---

## 4. Study Session Details

Each study session contains the following fields:

| Field | Data Type | Validation |
|---|---|---|
| Subject | String | Required |
| Topic | String | Required |
| Study Date | Date | Required |
| Duration | Number | Required, greater than 0 |
| Reminder Time | String | Required |
| Status | String | Pending or Completed |
| User | ObjectId | References the logged-in user |

The default study session status is **Pending**.

---

## 5. Project Folder Structure

The project is organised into two main folders: `client` and `server`.

### Client – Frontend

```text
client/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── loginComponent.jsx
│   │   ├── registerComponent.jsx
│   │   ├── dashboardComponent.jsx
│   │   └── addSession.jsx
│   │
│   ├── api.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env
├── package.json
└── index.html
```

**Important files:**

- `App.jsx` – Handles application routing and protected pages.
- `api.js` – Contains frontend API functions.
- `loginComponent.jsx` – Login form.
- `registerComponent.jsx` – Registration form.
- `dashboardComponent.jsx` – Displays study sessions and progress.
- `addSession.jsx` – Adds and edits study sessions.
- `main.jsx` – Entry point of the React application.

### Server – Backend

```text
server/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── userController.js
│   └── studySessionController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── userModel.js
│   └── sessionModel.js
│
├── routes/
│   ├── loginRoutes.js
│   └── sessionRoutes.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

**Important files:**

- `server.js` – Starts the Express server and connects application routes.
- `config/db.js` – Establishes the MongoDB connection.
- `models/userModel.js` – Defines the User schema.
- `models/sessionModel.js` – Defines the Study Session schema.
- `controllers/userController.js` – Handles registration and login.
- `controllers/studySessionController.js` – Handles study session operations.
- `middleware/authMiddleware.js` – Verifies JWT authentication.
- `middleware/errorMiddleware.js` – Handles backend errors.
- `routes/loginRoutes.js` – Defines user authentication routes.
- `routes/sessionRoutes.js` – Defines study session routes.

---

## 6. Database Design

The application uses MongoDB as its database and Mongoose to define schemas and interact with database collections.

### 6.1 User Collection

The User collection stores registered student information.

| Field | Type |
|---|---|
| name | String |
| email | String |
| password | String |

Passwords are stored as bcrypt hashes rather than plain text.

### 6.2 Study Session Collection

The Study Session collection stores the study schedules created by students.

| Field | Type |
|---|---|
| subject | String |
| topic | String |
| studyDate | Date |
| duration | Number |
| reminderTime | String |
| status | String |
| user | ObjectId |

The `user` field references the User collection to associate each study session with its owner.

---

## 7. Backend API Documentation

The backend provides REST APIs to manage user authentication and study sessions.

### Base URL

Local development:

```text
http://localhost:3000
```

### 7.1 User Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/register` | Register a new user |
| POST | `/api/users/login` | Log in an existing user |

### 7.2 Study Session APIs

All study session APIs require a valid JWT authentication token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sessions` | Add a study session |
| GET | `/api/sessions` | Get logged-in user's sessions |
| PUT | `/api/sessions/:id` | Update a study session |
| DELETE | `/api/sessions/:id` | Delete a study session |
| POST | `/api/sessions/:id/toggle-status` | Update session status |

### Authentication Header

For protected endpoints, include:

```text
Authorization: Bearer <JWT_TOKEN>
```

### Example: Register Request

```json
{
  "name": "Student",
  "email": "student@example.com",
  "password": "your-password"
}
```

### Example: Login Request

```json
{
  "email": "student@example.com",
  "password": "your-password"
}
```

### Example: Add Study Session

```json
{
  "subject": "Machine Learning",
  "topic": "Supervised Learning",
  "studyDate": "2026-12-17",
  "duration": 60,
  "reminderTime": "10:00",
  "status": "Pending"
}
```

---

## 8. Authentication and Security

The application uses bcrypt and JSON Web Token for authentication.

### Password Hashing

1. The student enters a password during registration.
2. The backend generates a salt using bcrypt.
3. The password is converted into a secure hash.
4. The hashed password is stored in MongoDB.

### JWT Authentication

1. The student logs in using valid credentials.
2. The backend verifies the email and password.
3. A JWT token is generated.
4. The frontend stores the token in localStorage.
5. Protected requests send the token through the Authorization header.
6. The backend middleware verifies the token before allowing access.

### User Data Protection

Study session operations use the authenticated user's ID to restrict access to their own records.

---

## 9. Installation and Setup

### Prerequisites

Install the following software:

- Node.js and npm
- Visual Studio Code
- MongoDB Atlas account
- Postman

### Step 1: Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### Step 2: Open the Project

```bash
cd capstone_project
```

### Step 3: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 4: Configure Backend Environment Variables

Create a `.env` file inside the server folder.

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

Use your own MongoDB Atlas connection string and a secure JWT secret. Never publish actual secret values.

### Step 5: Start the Backend

```bash
npm start
```

The backend should connect to MongoDB and start the Express server.

### Step 6: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 7: Configure Frontend Environment Variables

Create a `.env` file inside the client folder.

```env
VITE_API_URL=http://localhost:3000
```

### Step 8: Start the Frontend

```bash
npm run dev
```

Open the local application in your browser:

```text
http://localhost:5173
```

---

## 10. Testing

Postman is used to test backend API endpoints.

The following tests should be performed:

| Test | Expected Result |
|---|---|
| Register with valid details | User account created |
| Register with existing email | Error message displayed |
| Login with valid credentials | JWT token returned |
| Login with invalid credentials | Authentication error |
| Add a study session | Session saved |
| View study sessions | User's sessions returned |
| Edit a study session | Session updated |
| Delete a study session | Session deleted |
| Toggle session status | Status updated |
| Access protected API without token | Access denied |
| Access another user's session | Access denied or not found |

Frontend testing should also verify registration, login, logout, session management, reminders and dashboard progress.

---

## 11. AI Tools and Responsible Practices

AI tools were used to support application development, debugging and documentation.

### AI Task 1: Code Development

**Tool:** ChatGPT / Cline

**Sample Prompt:**

"Help me develop a beginner-friendly MERN Stack Smart Study Planner with separate client and server folders. Explain the purpose of each file and use simple code."

**Verification:**

Reviewed the generated code, checked the project structure and tested the application locally.

### AI Task 2: Debugging

**Tool:** ChatGPT / Cline

**Sample Prompt:**

"My React application is showing a Vite parsing error. Inspect the JSX structure, identify missing or extra brackets and provide a beginner-friendly correction."

**Verification:**

Compared the suggested changes with the original code, corrected syntax issues and ran the frontend build.

### AI Task 3: Documentation

**Tool:** ChatGPT

**Sample Prompt:**

"Prepare detailed README documentation for my Smart Study Planner MERN Stack project, including project overview, features, technologies, folder structure, API endpoints and setup instructions."

**Verification:**

Compared the documentation against the actual project structure, API routes and official capstone requirements.

Note: Replace these sample prompts with the exact prompts used during development if they differ.

---

## 12. Deployment

The application is designed to use MongoDB Atlas for cloud database hosting.

For deployment:

- Host the React frontend on a supported free hosting platform.
- Host the Node.js and Express backend on a supported free hosting platform.
- Configure the MongoDB Atlas connection string.
- Set the required environment variables on the hosting platforms.
- Configure the frontend API URL to point to the deployed backend.
- Test registration, login and study session operations on the deployed application.

**Deployment URLs:**

Frontend: `<ADD_YOUR_DEPLOYED_FRONTEND_URL>`

Backend: `<ADD_YOUR_DEPLOYED_BACKEND_URL>`

If deployment is not possible, provide a short screen recording showing the application running locally.


---

## 13. Project Learning Outcomes

Through this project, the following concepts are practised:

- Building a full-stack application using MERN.
- Creating REST APIs using Express.js and Node.js.
- Designing MongoDB schemas using Mongoose.
- Implementing password hashing with bcrypt.
- Implementing JWT authentication.
- Creating React components and forms.
- Managing application state using useState and useEffect.
- Implementing page navigation using React Router.
- Connecting frontend and backend using Fetch API.
- Managing environment variables.
- Using AI tools for coding, debugging and documentation.

---

## 14. Conclusion

Smart Study Planner is a MERN Stack web application designed to help students organise study sessions and monitor daily learning progress.

The application combines user authentication, study session management, reminders and dashboard-based progress tracking in a single platform.

This project provides practical experience in full-stack web development, database management, REST API development, authentication and responsible use of AI tools.

---

## 15. Author

**Project:** Smart Study Planner

**Project Type:** Individual Capstone Project

**Technology Stack:** MERN Stack

**Academic Project:** Full Stack Web Development


## 16.Three AI prompts with verification notes

AI Usage and Responsible Practices
AI tools such as ChatGPT and Cline were used during the development of the Smart Study Planner to understand concepts, generate code suggestions, identify errors, and improve project documentation.
1. Backend Development – REST API
AI Tool: ChatGPT / Cline

Prompt used:
Create a REST API for a Smart Study Planner using Node.js, Express.js, MongoDB and Mongoose. Include APIs to add, view, edit and delete study sessions. Each session should belong to the logged-in user. Use simple, beginner-friendly code.

Verification and corrections:
- Checked whether all CRUD endpoints worked using Postman.
- Verified that sessions were stored in MongoDB Atlas.
- Checked that users could access only their own study sessions.
- Corrected errors in routes and controller functions during testing.
2. Frontend Development – React Components
AI Tool: ChatGPT / Cline

Prompt used:
Help me build a Smart Study Planner frontend using React and Bootstrap. Create Login, Register, Dashboard and Add Study Session components. Use useState, useEffect, React Router and fetch API. Keep the code simple and beginner-friendly.

Verification and corrections:
- Checked whether all pages loaded correctly in the browser.
- Tested navigation between Login, Register and Dashboard pages.
- Verified that forms accepted valid inputs and displayed validation messages.
- Corrected missing imports, JSX syntax errors and component issues.
3. Debugging and Project Testing
AI Tool: ChatGPT / Cline

Prompt used:
Review my Smart Study Planner MERN project and identify errors without changing my existing code. Check authentication, protected routes, study session CRUD operations, reminders and dashboard progress calculations. Provide suggestions to fix any issues.

Verification and corrections:
- Reviewed the suggested changes before applying them.
- Tested login and registration using Postman and the frontend.
- Checked that protected pages redirected unauthenticated users to Login.
- Tested adding, editing, deleting and completing study sessions.
- Corrected issues based on actual test results.
Responsible Use of AI
AI tools were used as development assistants, not as replacements for understanding or testing. The generated code and suggestions were reviewed, modified when necessary, and tested manually to ensure that the application worked according to the project requirements.
