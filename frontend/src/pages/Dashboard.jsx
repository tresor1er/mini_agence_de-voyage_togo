import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { MapPin, Calendar, DollarSign, Users, Star, Phone, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const [trajets, setTrajets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filtres, setFiltres] = useState({
    villeDepart: '',
    villeArrivee: '',
    date: '',
  });
  const [selectedTrajet, setSelectedTrajet] = useState(null);
  const [reviews, setReviews] = useState([]);

  // Récupérer les trajets
  useEffect(() => {
    fetchTrajets();
  }, []);

  const fetchTrajets = async () => {
    setLoading(true);
    try {
      const res = await axios.get('http://localhost:8082/api/trajets');
      setTrajets(res.data);
      setError('');
    } catch (err) {
      setError('Impossible de charger les trajets. Vérifiez votre connexion.');
      console.error('Erreur API Trajets:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchReviews = async (trajetId) => {
    try {
      const res = await axios.get(`http://localhost:8088/api/reviews/trajet/${trajetId}`);
      setReviews(res.data);
    } catch (err) {
      console.error('Erreur lors de la récupération des avis:', err);
      setReviews([]);
    }
  };

  const handleTrajetClick = (trajet) => {
    setSelectedTrajet(trajet);
    fetchReviews(trajet.id);
  };

  const filteredTrajets = trajets.filter(t => {
    const matchDepart = !filtres.villeDepart || t.villeDepart?.toLowerCase().includes(filtres.villeDepart.toLowerCase());
    const matchArrivee = !filtres.villeArrivee || t.villeArrivee?.toLowerCase().includes(filtres.villeArrivee.toLowerCase());
    const matchDate = !filtres.date || t.dateDepart === filtres.date;
    return matchDepart && matchArrivee && matchDate;
  });

  const handleReserver = (trajet) => {
    // Rediriger vers la page de réservation
    localStorage.setItem('selectedTrajet', JSON.stringify(trajet));
    window.location.href = '/reservation';
  };

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '50px', background: 'linear-gradient(135deg, rgba(5,5,5,1) 0%, rgba(10,20,40,1) 100%)' }}>
      <div className="container">
        {/* En-tête */}
        <h1 className="neon-text" style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
          Découvrez nos Trajets
        </h1>

        {/* Filtres */}
        <div style={{
          background: 'rgba(0, 243, 255, 0.05)',
          border: '1px solid rgba(0, 243, 255, 0.2)',
          padding: '2rem',
          borderRadius: '12px',
          marginBottom: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
        }}>
          <div>
            <label style={{ color: 'var(--primary-blue)', display: 'block', marginBottom: '0.5rem' }}>
              <MapPin size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Départ
            </label>
            <input
              type="text"
              className="neon-input"
              placeholder="Ville de départ"
              value={filtres.villeDepart}
              onChange={(e) => setFiltres({ ...filtres, villeDepart: e.target.value })}
            />
          </div>
          <div>
            <label style={{ color: 'var(--primary-blue)', display: 'block', marginBottom: '0.5rem' }}>
              <ArrowRight size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Destination
            </label>
            <input
              type="text"
              className="neon-input"
              placeholder="Ville d'arrivée"
              value={filtres.villeArrivee}
              onChange={(e) => setFiltres({ ...filtres, villeArrivee: e.target.value })}
            />
          </div>
          <div>
            <label style={{ color: 'var(--primary-blue)', display: 'block', marginBottom: '0.5rem' }}>
              <Calendar size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Date
            </label>
            <input
              type="date"
              className="neon-input"
              value={filtres.date}
              onChange={(e) => setFiltres({ ...filtres, date: e.target.value })}
            />
          </div>
        </div>

        {/* Message d'erreur */}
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

        {/* Liste des trajets */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Chargement des trajets...
          </div>
        ) : filteredTrajets.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            <p>Aucun trajet disponible pour ces critères de recherche.</p>
            <button className="btn-neon" style={{ marginTop: '1rem' }} onClick={() => setFiltres({ villeDepart: '', villeArrivee: '', date: '' })}>
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {filteredTrajets.map((t) => (
              <div key={t.id} className="glass-panel" style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}>
                <div style={{ marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <MapPin size={24} color="#00f3ff" />
                    <div>
                      <h3 style={{ color: 'var(--primary-blue)', margin: '0', fontSize: '1.3rem' }}>
                        {t.villeDepart} <span style={{ color: 'var(--text-muted)' }}>→</span> {t.villeArrivee}
                      </h3>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <div>
                      <p style={{ margin: '0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Calendar size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />
                        Date
                      </p>
                      <p style={{ margin: '0', fontWeight: 'bold', color: '#00f3ff' }}>
                        {t.dateDepart || 'N/A'}
                      </p>
                    </div>
                    <div>
                      <p style={{ margin: '0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        <Users size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />
                        Places
                      </p>
                      <p style={{ margin: '0', fontWeight: 'bold', color: '#00cc66' }}>
                        {t.nombreSiegesTotal || 0} sièges
                      </p>
                    </div>
                  </div>

                  <div style={{ 
                    background: 'rgba(0, 243, 255, 0.1)', 
                    padding: '0.8rem', 
                    borderRadius: '8px',
                    marginBottom: '1rem',
                  }}>
                    <p style={{ margin: '0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      <DollarSign size={14} style={{ display: 'inline', marginRight: '0.3rem' }} />
                      Prix par personne
                    </p>
                    <p style={{ margin: '0', fontWeight: 'bold', fontSize: '1.3rem', color: '#00f3ff' }}>
                      {t.prix || 0} CFA
                    </p>
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                    <button 
                      className="btn-neon" 
                      style={{ flex: 1, padding: '0.7rem' }}
                      onClick={() => handleReserver(t)}
                    >
                      Réserver
                    </button>
                    <button 
                      className="btn-solid" 
                      style={{ flex: 1, padding: '0.7rem' }}
                      onClick={() => handleTrajetClick(t)}
                    >
                      Avis
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal d'avis */}
        {selectedTrajet && (
          <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 999,
          }} onClick={() => setSelectedTrajet(null)}>
            <div className="glass-panel" style={{ maxWidth: '500px', maxHeight: '80vh', overflow: 'auto' }} onClick={(e) => e.stopPropagation()}>
              <h3 className="neon-text" style={{ marginBottom: '1rem' }}>
                {selectedTrajet.villeDepart} → {selectedTrajet.villeArrivee}
              </h3>
              
              <h4 style={{ color: 'var(--primary-blue)', marginTop: '1.5rem', marginBottom: '1rem' }}>
                <Star size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Avis des voyageurs ({reviews.length})
              </h4>
              
              {reviews.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>Aucun avis pour ce trajet encore.</p>
              ) : (
                reviews.map((review, idx) => (
                  <div key={idx} style={{ 
                    background: 'rgba(0, 243, 255, 0.1)', 
                    padding: '1rem', 
                    borderRadius: '8px', 
                    marginBottom: '1rem',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      {[...Array(review.rating || 0)].map((_, i) => (
                        <Star key={i} size={16} fill="#ffc107" color="#ffc107" />
                      ))}
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                        ({review.rating}/5)
                      </span>
                    </div>
                    <p style={{ margin: '0', color: 'var(--text-muted)' }}>{review.comment}</p>
                  </div>
                ))
              )}

              <button className="btn-solid" style={{ width: '100%', marginTop: '1rem' }} onClick={() => setSelectedTrajet(null)}>
                Fermer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
