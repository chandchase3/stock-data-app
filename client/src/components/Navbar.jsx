// Navbar.jsx
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      {/* Left */}
      <div className={styles.navbarLogo}>
        <Link to="/">Home</Link>
      </div>

      {/* Right */}
      <div className={styles.navbarLinks}>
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
