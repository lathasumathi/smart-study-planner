import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./authContext";

import LoginComponent from "./components/loginComponent";
import RegisterComponent from "./components/registerComponent";
import DashboardComponent from "./components/dashboardComponent";
import AddSession from "./components/addSession";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

function AppContent() {
  const { token, logout, login } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <BrowserRouter>
      <header>
        <nav className="navbar navbar-expand-lg navbar-dark bg-success">
          <div className="container">
            <Link className="navbar-brand d-flex align-items-center" to="/">
              <img
                src="/favicon.png"
                alt="Smart Study Planner Logo"
                style={{
                  width: "40px",
                  height: "40px",
                  marginRight: "10px",
                  objectFit: "contain",
                }}
              />
              Smart Study Planner
            </Link>

            <div className="navbar-nav">
              {!token ? (
                <>
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                  <Link className="nav-link" to="/register">
                    Register
                  </Link>
                </>
              ) : (
                <>
                  <Link className="nav-link" to="/dashboard">
                    Dashboard
                  </Link>
                  <Link className="nav-link" to="/add-session">
                    Add Session
                  </Link>
                  <button
                    className="btn btn-outline-light ms-2"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          </div>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<LoginComponent onLogin={login} />} />

        <Route path="/register" element={<RegisterComponent />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardComponent />
            </ProtectedRoute>
          }
        />

        <Route
          path="/add-session"
          element={
            <ProtectedRoute>
              <AddSession />
            </ProtectedRoute>
          }
        />

        <Route
          path="/edit-session/:id"
          element={
            <ProtectedRoute>
              <AddSession />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
