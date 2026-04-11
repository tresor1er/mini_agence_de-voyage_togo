import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    motDePasse: '',
    motDePasseConfirm: '',
    telephone: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.nom || !formData.email || !formData.motDePasse) {
      setError('Les champs obligatoires doivent être remplis');
      return;
    }

    if (formData.motDePasse !== formData.motDePasseConfirm) {
      setError('Les mots de passe ne correspondent pas');
      return;
    }

    if (formData.motDePasse.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8081/api/auth/register', {
        nom: formData.nom,
        email: formData.email,
        motDePasse: formData.motDePasse,
        telephone: formData.telephone,
      });
      
      localStorage.setItem('authToken', res.data.token || '');
      localStorage.setItem('userId', res.data.userId || '');
      localStorage.setItem('userEmail', formData.email);
      alert('Inscription réussie! Bienvenue ' + formData.nom);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
      console.error('Erreur inscription:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container flex-center" style={{ minHeight: '90vh', paddingTop: '80px', paddingBottom: '40px' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '450px' }}>
        <h2 className="neon-text" style={{ textAlign: 'center', marginBottom: '2rem', fontSize: '2rem' }}>
          S'inscrire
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

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <User size={18} /> Nom complet
            </label>
            <input 
              type="text" 
              name="nom"
              className="neon-input" 
              value={formData.nom}
              onChange={handleChange}
              placeholder="Jean Dupont"
              required 
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Mail size={18} /> Email
            </label>
            <input 
              type="email" 
              name="email"
              className="neon-input" 
              value={formData.email}
              onChange={handleChange}
              placeholder="vous@exemple.com"
              required 
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Phone size={18} /> Téléphone
            </label>
            <input 
              type="tel" 
              name="telephone"
              className="neon-input" 
              value={formData.telephone}
              onChange={handleChange}
              placeholder="+228 90 12 34 56"
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Lock size={18} /> Mot de passe
            </label>
            <input 
              type="password" 
              name="motDePasse"
              className="neon-input" 
              value={formData.motDePasse}
              onChange={handleChange}
              placeholder="Au moins 6 caractères"
              required 
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Lock size={18} /> Confirmer mot de passe
            </label>
            <input 
              type="password" 
              name="motDePasseConfirm"
              className="neon-input" 
              value={formData.motDePasseConfirm}
              onChange={handleChange}
              placeholder="Confirmez votre mot de passe"
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-solid" 
            style={{ width: '100%', display: 'block', marginTop: '1rem', opacity: loading ? 0.7 : 1 }}
            disabled={loading}
          >
            {loading ? 'Inscription en cours...' : 'S\'inscrire'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Déjà inscrit ? <a href="/login" style={{ color: 'var(--primary-blue)', textDecoration: 'none', fontWeight: 'bold' }}>Se connecter</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
