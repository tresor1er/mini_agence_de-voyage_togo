import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email || !password) {
      setError('Veuillez remplir tous les champs');
      setLoading(false);
      return;
    }

    try {
      const res = await axios.post('http://localhost:8081/api/auth/login', {
        email, 
        motDePasse: password
      });
      
      // Sauvegarder le token et les données utilisateur
      localStorage.setItem('authToken', res.data.token || '');
      localStorage.setItem('userId', res.data.userId || '');
      localStorage.setItem('userEmail', email);
      
      alert('Connexion réussie!');
      
      // Rediriger vers la page précédente ou dashboard
      const from = location.state?.from?.pathname || '/dashboard';
      navigate(from);
    } catch (err) {
      setError(err.response?.data?.message || 'Identifiants invalides ou service indisponible');
      console.error('Erreur login:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex-center" style={{ minHeight: '90vh', paddingTop: '80px', paddingBottom: '40px' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="neon-text" style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <LogIn size={32} /> Connexion
        </h2>

        {error && (
          <div style={{
            background: 'rgba(255, 0, 0, 0.1)',
            border: '1px solid #ff6b6b',
            color: '#ff6b6b',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Mail size={18} /> Email
            </label>
            <input 
              type="email" 
              className="neon-input" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              required 
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Lock size={18} /> Mot de passe
            </label>
            <input 
              type="password" 
              className="neon-input" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Votre mot de passe"
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-solid" 
            style={{ width: '100%', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Connexion en cours...' : 'Se Connecter'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Pas encore inscrit ? <a href="/register" style={{ color: 'var(--primary-blue)', textDecoration: 'none', fontWeight: 'bold' }}>S\'inscrire ici</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
