import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, User, LogIn, LogOut, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const email = localStorage.getItem('userEmail');
    if (token) {
      setIsLoggedIn(true);
      setUserEmail(email || '');
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '1rem 2rem',
      background: 'rgba(5, 5, 5, 0.8)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(0, 243, 255, 0.15)'
    }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Compass color="#00f3ff" size={32} />
          <h2 className="neon-text" style={{ margin: 0, fontSize: '1.5rem' }}>VoyageTogo</h2>
        </Link>

        {/* Menu desktop */}
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {isLoggedIn ? (
            <>
              <Link to="/dashboard" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                🌍 Trajets
              </Link>
              <Link to="/mes-reservations" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                📋 Mes réservations
              </Link>
              <Link to="/profile" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                👤 Profil
              </Link>
              <Link to="/avis" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                ⭐ Avis
              </Link>
              <Link to="/support" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                🎧 Support
              </Link>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                paddingLeft: '1.5rem',
                borderLeft: '1px solid rgba(0, 243, 255, 0.2)'
              }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                  {userEmail}
                </span>
                <button
                  onClick={handleLogout}
                  className="btn-neon"
                  style={{
                    padding: '0.5rem 1rem',
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <LogOut size={18} />
                  Déconnexion
                </button>
              </div>
            </>
          ) : (
            <>
              <Link to="/dashboard" style={{ fontWeight: 500, color: '#00f3ff', textDecoration: 'none' }}>
                Trajets
              </Link>
              <Link to="/login" className="btn-neon" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <LogIn size={18} />
                Connexion
              </Link>
              <Link to="/register" className="btn-solid" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <User size={18} />
                S'inscrire
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
