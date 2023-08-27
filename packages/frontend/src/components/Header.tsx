import { Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export function Header() {
  const { isLoggedIn, user } = useAuthStore();
  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="navbar-brand">conduit</Link>
        <ul className="nav">
          <li><Link to="/">Home</Link></li>
          {isLoggedIn ? (<>
            <li><Link to="/editor">New Article</Link></li>
            <li><Link to="/settings">Settings</Link></li>
            <li><Link to={`/profile/${user?.username}`}>{user?.username}</Link></li>
          </>) : (<>
            <li><Link to="/login">Sign In</Link></li>
            <li><Link to="/register">Sign Up</Link></li>
          </>)}
        </ul>
      </div>
    </nav>
  );
}
