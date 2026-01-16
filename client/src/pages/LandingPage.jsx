import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const LandingPage = () => {
  const { user, isAuthenticated, logout } = useContext(AuthContext);

  return (
    <div className="container">
      <nav className="navbar">
        <h1>School Institute</h1>

        {isAuthenticated ? (
          <div className="navbar-right">
            <span>
              Welcome, {user?.email} ({user?.role})
            </span>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" className="link">
            Login
          </Link>
        )}
      </nav>

      <main className="main">
        <h2>Welcome to School Institute Management System</h2>
        <p>Streamline your school operations with our comprehensive management platform</p>

        {!isAuthenticated ? (
          <Link to="/register" className="primary-btn">
            Get Started
          </Link>
        ) : (
          <p>You are logged in.</p>
        )}
      </main>
    </div>
  );
};

export default LandingPage;
