import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      {/* Left */}
      <div className="navbar-logo">
        <Link to="/">Home</Link>
      </div>

      {/* Right */}
      <div className="navbar-links">
        <Link to="/lists">Lists</Link>
        <Link to="/news">News</Link>
        <Link to="/search">Search</Link>
        <Link to="/notes">Notes</Link>
        <Link to="/profile">Profile</Link>
      </div>
    </nav>
  );
};

export default Navbar;
