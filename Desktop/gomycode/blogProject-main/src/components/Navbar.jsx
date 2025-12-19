import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './navbar.css'

export default function Navbar({ isLoggedIn = false }) {
    const linksRef = useRef(null);
    const activeElRef = useRef(null);
    const navigate = useNavigate();

    const handleLogout = () => {
      // Clear any auth tokens here if needed
      navigate('/login');
    };

    const moveOutlineTo = (el) => {
      const links = linksRef.current;
      if (!links || !el) return;

      activeElRef.current = el;

      // Place the animation tightly around the hovered item.
      const padX = 22;
      const padY = 14;
      const x = el.offsetLeft - padX;
      const y = el.offsetTop - padY;
      const w = el.offsetWidth + padX * 2.5;
      const h = el.offsetHeight + padY * 2.3;

      links.style.setProperty('--outline-x', `${x}px`);
      links.style.setProperty('--outline-y', `${y}px`);
      links.style.setProperty('--outline-w', `${w}px`);
      links.style.setProperty('--outline-h', `${h}px`);
    };

    useEffect(() => {
      const links = linksRef.current;
      if (!links) return;

      const first = links.querySelector('.btn');
      if (first) moveOutlineTo(first);

      const onResize = () => {
        if (activeElRef.current) moveOutlineTo(activeElRef.current);
      };

      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }, []);

    return (
    <nav className="nav">
        <div className="container">
            <h1 className="logo">Sunrise Blog</h1>

            <div className="nav-links" ref={linksRef}>
              {!isLoggedIn ? (
                <>
                  <Link to="/login" className="btn" onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}>
                    Login
                  </Link>
                  <Link to="/signup" className="btn" onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}>
                    Sign Up
                  </Link>
                </>
              ) : (
                <button 
                  className="btn logout-btn" 
                  onClick={handleLogout}
                  onMouseEnter={(e) => moveOutlineTo(e.currentTarget)}
                  aria-label="Logout"
                >
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                    <polyline points="16 17 21 12 16 7" />
                    <line x1="21" y1="12" x2="9" y2="12" />
                  </svg>
                  <span>Logout</span>
                </button>
              )}

              <svg
                className="outline"
                viewBox="0 0 100 50"
                aria-hidden="true"
              >
                <path className="corner corner-tl" d="M10 30 V10 H30" />
                <path className="corner corner-br" d="M70 40 H90 V20" />
              </svg>
            </div>
        </div>
    </nav>
        
    )
  }
