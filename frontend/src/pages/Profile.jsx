import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Save } from 'lucide-react';

const Profile = () => {
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    preferredClass: 'standard',
    favoriteItineraries: '',
    paymentMethod: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      navigate('/login');
      return;
    }

    try {
      const res = await axios.get(`http://localhost:8087/api/profiles/user/${userId}`);
      setProfile(res.data);
    } catch (err) {
      // Profile n'existe pas encore, on utilise les valeurs par défaut
      console.log('Profil vierge');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('Vous devez être connecté');
      navigate('/login');
      return;
    }

    try {
      await axios.post('http://localhost:8087/api/profiles', {
        userId: parseInt(userId),
        ...profile,
      });
      setSuccess('Profil mise à jour avec succès!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la sauvegarde du profil');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <h1 className="neon-text" style={{ marginBottom: '2rem', textAlign: 'center' }}>Mon Profil</h1>

      <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto' }}>
        {success && (
          <div style={{
            background: 'rgba(0, 200, 100, 0.1)',
            border: '1px solid #00cc66',
            color: '#00cc66',
            padding: '1rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
          }}>
            ✓ {success}
          </div>
        )}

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

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <User size={18} /> Nom complet
            </label>
            <input
              type="text"
              name="fullName"
              className="neon-input"
              value={profile.fullName}
              onChange={handleChange}
              placeholder="Jean Dupont"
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
              value={profile.email}
              onChange={handleChange}
              placeholder="vous@exemple.com"
              disabled
            />
          </div>

          <div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Phone size={18} /> Téléphone
            </label>
            <input
              type="tel"
              name="phone"
              className="neon-input"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+228 90 12 34 56"
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              Classe de voyage préférée
            </label>
            <select
              name="preferredClass"
              className="neon-input"
              value={profile.preferredClass}
              onChange={handleChange}
              style={{ width: '100%' }}
            >
              <option value="standard">Standard</option>
              <option value="business">Business</option>
              <option value="premium">Premium</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              Itinéraires favoris
            </label>
            <textarea
              name="favoriteItineraries"
              className="neon-input"
              value={profile.favoriteItineraries}
              onChange={handleChange}
              placeholder="Ex: Lomé-Accra, Kpalimé-Atakpamé"
              rows="3"
              style={{ width: '100%', resize: 'vertical' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              Moyen de paiement préféré
            </label>
            <select
              name="paymentMethod"
              className="neon-input"
              value={profile.paymentMethod}
              onChange={handleChange}
              style={{ width: '100%' }}
            >
              <option value="">Sélectionner</option>
              <option value="carte">Carte bancaire</option>
              <option value="mobile">Mobile money</option>
              <option value="virement">Virement</option>
              <option value="especes">Espèces</option>
            </select>
          </div>

          <button
            type="button"
            className="btn-solid"
            onClick={handleSaveProfile}
            disabled={loading}
            style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: loading ? 0.7 : 1 }}
          >
            <Save size={18} /> {loading ? 'Sauvegarde...' : 'Sauvegarder le profil'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Profile;
