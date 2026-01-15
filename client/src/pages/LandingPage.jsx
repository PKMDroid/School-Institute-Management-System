import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div>
      <nav>
        <h1>School Institute</h1>
        <Link to="/login">Login</Link>
      </nav>

      <main>
        <h2>Welcome to School Institute Management System</h2>
        <p>Streamline your school operations with our comprehensive management platform</p>
        <Link to="/register">Get Started</Link>
      </main>
    </div>
  );
};

export default LandingPage;
