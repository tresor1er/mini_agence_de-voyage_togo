import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, DollarSign, Calendar, Ticket } from 'lucide-react';

const Reservation = () => {
  const [trajet, setTrajet] = useState(null);
  const [nombrePlaces, setNombrePlaces] = useState(1);
  const [typeClasse, setTypeClasse] = useState('standard');
  const [prixTotal, setPrixTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const selectedTrajet = JSON.parse(localStorage.getItem('selectedTrajet') || '{}');
    setTrajet(selectedTrajet);
    calculerPrix(selectedTrajet);
  }, []);

  const calculerPrix = async (trajetData) => {
    if (!trajetData.id) return;
    try {
      const res = await axios.post('http://localhost:8084/api/pricing/calculate', {
        trajetId: trajetData.id,
        departureDate: trajetData.dateDepart,
        travelClass: typeClasse,
        basePrice: trajetData.prix,
        promotionCode: '',
      });
      setPrixTotal(res.data * nombrePlaces);
    } catch (err) {
      console.error('Erreur calcul prix:', err);
    }
  };

  const handleClasseChange = (classe) => {
    setTypeClasse(classe);
    calculerPrix(trajet);
  };

  const handleReserver = async () => {
    setLoading(true);
    setError('');
    
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setError('Vous devez être connecté pour réserver');
      navigate('/login', { state: { from: { pathname: '/reservation' } } });
      return;
    }

    try {
      // Créer la commande
      const orderRes = await axios.post('http://localhost:8085/api/orders', {
        userId: parseInt(userId),
        trajetId: trajet.id,
        seats: nombrePlaces,
        totalPrice: prixTotal,
      });

      // Créer la facture
      await axios.post('http://localhost:8086/api/invoices', {
        orderId: orderRes.data.id,
        userId: parseInt(userId),
        amount: prixTotal,
      });

      // Envoyer notification
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        await axios.post('http://localhost:8091/api/notifications/email', {
          to: userEmail,
          subject: `Réservation confirmée - ${trajet.villeDepart} vers ${trajet.villeArrivee}`,
          body: `Votre réservation pour ${nombrePlaces} place(s) est confirmée. Total: ${prixTotal} CFA`,
        });
      }

      alert(`Réservation réussie! Commande #${orderRes.data.id}`);
      navigate('/mes-reservations');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la réservation');
      console.error('Erreur réservation:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!trajet || !trajet.id) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <p style={{ color: 'var(--text-muted)' }}>Aucun trajet sélectionné. Veuillez retourner au dashboard.</p>
        <button className="btn-neon" style={{ marginTop: '1rem' }} onClick={() => navigate('/dashboard')}>
          Retour au Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <h1 className="neon-text" style={{ marginBottom: '2rem', textAlign: 'center' }}>Réserver votre Trajet</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
        {/* Détails du trajet */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <MapPin size={24} /> Trajet sélectionné
          </h2>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ color: '#00f3ff', marginBottom: '1rem' }}>
              {trajet.villeDepart} <span style={{ color: 'var(--text-muted)' }}>→</span> {trajet.villeArrivee}
            </h3>

            <div style={{ background: 'rgba(0, 243, 255, 0.1)', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>
                <Calendar size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Date: <strong style={{ color: '#00f3ff' }}>{trajet.dateDepart}</strong>
              </p>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>
                <Users size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Places disponibles: <strong style={{ color: '#00cc66' }}>{trajet.nombreSiegesTotal}</strong>
              </p>
              <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)' }}>
                <DollarSign size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                Prix unitaire: <strong style={{ color: '#00f3ff' }}>{trajet.prix} CFA</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Options de réservation */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Ticket size={24} /> Options de réservation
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

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
              <Users size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />
              Nombre de places
            </label>
            <select 
              className="neon-input" 
              value={nombrePlaces}
              onChange={(e) => setNombrePlaces(parseInt(e.target.value))}
              style={{ width: '100%', padding: '0.7rem' }}
            >
              {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} place{n > 1 ? 's' : ''}</option>)}
            </select>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--primary-blue)' }}>
              Classe de voyage
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem' }}>
              {['standard', 'business', 'premium'].map(classe => (
                <button
                  key={classe}
                  onClick={() => handleClasseChange(classe)}
                  style={{
                    padding: '0.8rem',
                    borderRadius: '8px',
                    border: typeClasse === classe ? '2px solid #00f3ff' : '1px solid rgba(0, 243, 255, 0.3)',
                    background: typeClasse === classe ? 'rgba(0, 243, 255, 0.1)' : 'transparent',
                    color: '#00f3ff',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  {classe.charAt(0).toUpperCase() + classe.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div style={{
            background: 'rgba(0, 243, 255, 0.15)',
            padding: '1.5rem',
            borderRadius: '8px',
            marginBottom: '1.5rem',
            border: '1px solid rgba(0, 243, 255, 0.3)',
          }}>
            <p style={{ margin: '0', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Montant total</p>
            <h3 style={{ margin: '0', fontSize: '2rem', color: '#00f3ff' }}>
              {prixTotal} CFA
            </h3>
          </div>

          <button
            className="btn-solid"
            onClick={handleReserver}
            disabled={loading}
            style={{ width: '100%', padding: '1rem', fontSize: '1.1rem', opacity: loading ? 0.7 : 1 }}
          >
            {loading ? 'Traitement...' : 'Confirmer la réservation'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reservation;
