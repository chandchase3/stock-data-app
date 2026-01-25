import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left - Logo */}
      <div className="navbar-logo">
        <Link to="/">Home</Link>
      </div>

      {/* Middle & Right - All nav items */}
      <div className="navbar-links">
        <Link to="/counter">Counter</Link>
        <Link to="/search">Search</Link>
        <Link to="/lists">Lists</Link>
        <Link to="/news">News</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
};

export default Navbar;
