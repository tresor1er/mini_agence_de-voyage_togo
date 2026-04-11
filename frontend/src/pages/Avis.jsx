import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { MessageCircle, Send, Star, AlertCircle, CheckCircle } from 'lucide-react';

const Avis = () => {
  const [myReviews, setMyReviews] = useState([]);
  const [formData, setFormData] = useState({
    trajetId: '',
    rating: 5,
    comment: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [trajets, setTrajets] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      navigate('/login');
      return;
    }
    fetchMyReviews();
    fetchTrajets();
  }, [navigate]);

  const fetchMyReviews = async () => {
    try {
      const userId = localStorage.getItem('userId');
      const res = await axios.get(`http://localhost:8088/api/reviews/user/${userId}`);
      setMyReviews(res.data);
    } catch (err) {
      console.error('Erreur lors de la récupération des avis:', err);
    }
  };

  const fetchTrajets = async () => {
    try {
      const res = await axios.get('http://localhost:8085/api/orders');
      const userId = localStorage.getItem('userId');
      // Filtrer les trajets de l'utilisateur ayant des commandes complètes
      const userTrajets = res.data
        .filter(order => order.userId == userId && order.status === 'COMPLETED')
        .map(order => ({ id: order.trajetId, departure: order.departure, destination: order.destination }));
      setTrajets([...new Map(userTrajets.map(t => [t.id, t])).values()]);
    } catch (err) {
      console.error('Erreur lors de la récupération des trajets:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const userId = localStorage.getItem('userId');
    if (!userId || !formData.trajetId) {
      setError('Veuillez sélectionner un trajet');
      setLoading(false);
      return;
    }

    try {
      await axios.post('http://localhost:8088/api/reviews', {
        userId: parseInt(userId),
        trajetId: parseInt(formData.trajetId),
        rating: formData.rating,
        comment: formData.comment,
      });

      setFormData({ trajetId: '', rating: 5, comment: '' });
      setSuccess('Avis publié avec succès!');
      fetchMyReviews();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la publication de l\'avis');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating, interactive = false, onChange = null) => {
    return (
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        {[1, 2, 3, 4, 5].map(star => (
          <Star
            key={star}
            size={24}
            style={{
              cursor: interactive ? 'pointer' : 'default',
              fill: star <= rating ? '#FFD700' : 'transparent',
              color: star <= rating ? '#FFD700' : '#666',
              transition: 'all 0.2s',
            }}
            onClick={() => interactive && onChange && onChange(star)}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <h1 className="neon-text" style={{ marginBottom: '2rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <MessageCircle size={32} /> Avis et Évaluations
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Formulaire d'ajout d'avis */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Ajouter un avis</h2>

          {error && (
            <div style={{
              background: 'rgba(255, 0, 0, 0.1)',
              border: '1px solid #ff6b6b',
              color: '#ff6b6b',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <AlertCircle size={18} /> {error}
            </div>
          )}

          {success && (
            <div style={{
              background: 'rgba(0, 200, 100, 0.1)',
              border: '1px solid #00cc66',
              color: '#00cc66',
              padding: '1rem',
              borderRadius: '8px',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}>
              <CheckCircle size={18} /> {success}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                Trajet
              </label>
              <select
                name="trajetId"
                className="neon-input"
                value={formData.trajetId}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner un trajet...</option>
                {trajets.map(trajet => (
                  <option key={trajet.id} value={trajet.id}>
                    {trajet.departure} → {trajet.destination}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                Note ({formData.rating}/5)
              </label>
              {renderStars(formData.rating, true, (rating) => {
                setFormData(prev => ({ ...prev, rating }));
              })}
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                Commentaire
              </label>
              <textarea
                name="comment"
                className="neon-input"
                value={formData.comment}
                onChange={handleChange}
                placeholder="Partagez votre expérience..."
                rows="5"
                required
                style={{ width: '100%', resize: 'vertical' }}
              />
            </div>

            <button
              type="submit"
              className="btn-solid"
              disabled={loading}
              style={{ padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', opacity: loading ? 0.7 : 1 }}
            >
              <Send size={18} /> {loading ? 'Envoi...' : 'Publier l\'avis'}
            </button>
          </form>
        </div>

        {/* Liste des avis de l'utilisateur */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Mes avis ({myReviews.length})</h2>

          {myReviews.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
              Vous n'avez pas encore publié d'avis.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '500px', overflowY: 'auto' }}>
              {myReviews.map(review => (
                <div
                  key={review.id}
                  style={{
                    background: 'rgba(0, 243, 255, 0.05)',
                    border: '1px solid rgba(0, 243, 255, 0.2)',
                    padding: '1rem',
                    borderRadius: '8px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: '0', color: '#00f3ff', flex: 1 }}>Trajet {review.trajetId}</h4>
                    <span style={{ color: '#FFD700', display: 'flex', gap: '0.2rem' }}>
                      {renderStars(review.rating)}
                    </span>
                  </div>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {review.comment}
                  </p>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {new Date(review.createdAt).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Avis;
