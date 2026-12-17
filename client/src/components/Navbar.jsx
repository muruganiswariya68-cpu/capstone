import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="brand">🌸 Women Support Portal</Link>
      <div className="nav-right">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/resources">Resources</NavLink>
        {admin ? (
          <>
            <NavLink to="/admin">Dashboard</NavLink>
            <button className="btn btn-outline btn-small" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/admin/login">Admin Login</NavLink>
        )}
      </div>
    </nav>
  );
}
