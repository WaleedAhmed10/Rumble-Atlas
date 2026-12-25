import { NavLink, Link } from 'react-router-dom';
import { IMAGES } from '../constants/images';
import { useAuth } from '../auth';

export default function Navbar() {
  const { user, logout } = useAuth();
  return (
    <header className="site-header nav-modern">
      <Link to="/" className="brand-lockup"><img src={IMAGES.banner} alt="Rumble Atlas" /><span>RUMBLE <b>ATLAS</b></span></Link>
      <nav>
        {user ? <>
          <NavLink to="/" end>Home</NavLink><NavLink to="/wrestlers">Wrestlers</NavLink><NavLink to="/builder">Builder</NavLink><NavLink to="/predictions">AI Predict</NavLink><NavLink to="/simulate">Simulate</NavLink><NavLink to="/results">Results</NavLink>
          <span className="nav-user">{user.email}</span><button type="button" className="nav-login" onClick={logout}>Sign out</button>
        </> : <>
          <a href="#features">Experience</a><a href="#how-it-works">How it works</a><NavLink className="nav-login" to="/login">Sign in <span>↗</span></NavLink>
        </>}
      </nav>
    </header>
  );
}
