import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { HeadsetIcon, Send, AlertCircle, CheckCircle } from 'lucide-react';

const Support = () => {
  const [tickets, setTickets] = useState([]);
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchTickets();
  }, []);

  const fetchTickets = async () => {
    try {
      const res = await axios.get('http://localhost:8089/api/support/tickets');
      // Filtrer les tickets de l'utilisateur connecté
      const userId = localStorage.getItem('userId');
      const userTickets = res.data.filter(t => t.userId == userId);
      setTickets(userTickets);
    } catch (err) {
      console.error('Erreur lors de la récupération des tickets:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateTicket = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const userId = localStorage.getItem('userId');
    if (!userId) {
      navigate('/login');
      return;
    }

    try {
      const res = await axios.post('http://localhost:8089/api/support/tickets', {
        userId: parseInt(userId),
        subject: formData.subject,
        description: formData.description,
      });

      setFormData({ subject: '', description: '' });
      setSuccess('Ticket de support créé avec succès!');
      fetchTickets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création du ticket');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN': return '#ff9800';
      case 'IN_PROGRESS': return '#2196f3';
      case 'RESOLVED': return '#4caf50';
      default: return '#666';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'OPEN': return '🔴 Ouvert';
      case 'IN_PROGRESS': return '🟡 En cours';
      case 'RESOLVED': return '🟢 Résolu';
      default: return status;
    }
  };

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <h1 className="neon-text" style={{ marginBottom: '2rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <HeadsetIcon size={32} /> Support Client
      </h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Formulaire de création de ticket */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Créer un ticket</h2>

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

          <form onSubmit={handleCreateTicket} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                Sujet
              </label>
              <input
                type="text"
                name="subject"
                className="neon-input"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Ex: Problème de réservation"
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>
                Description
              </label>
              <textarea
                name="description"
                className="neon-input"
                value={formData.description}
                onChange={handleChange}
                placeholder="Décrivez votre problème en détail..."
                rows="6"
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
              <Send size={18} /> {loading ? 'Envoi...' : 'Envoyer le ticket'}
            </button>
          </form>
        </div>

        {/* Liste des tickets */}
        <div className="glass-panel">
          <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>Mes tickets ({tickets.length})</h2>

          {tickets.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem 0' }}>
              Aucun ticket de support créé.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '500px', overflowY: 'auto' }}>
              {tickets.map(ticket => (
                <div
                  key={ticket.id}
                  style={{
                    background: 'rgba(0, 243, 255, 0.05)',
                    border: '1px solid rgba(0, 243, 255, 0.2)',
                    padding: '1rem',
                    borderRadius: '8px',
                    borderLeft: `4px solid ${getStatusColor(ticket.status)}`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h4 style={{ margin: '0', color: '#00f3ff', flex: 1 }}>#{ticket.id} - {ticket.subject}</h4>
                    <span style={{ color: getStatusColor(ticket.status), fontWeight: 'bold', fontSize: '0.9rem' }}>
                      {getStatusLabel(ticket.status)}
                    </span>
                  </div>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    {ticket.description}
                  </p>
                  {ticket.response && (
                    <div style={{
                      background: 'rgba(0, 200, 100, 0.1)',
                      padding: '0.8rem',
                      borderRadius: '6px',
                      marginTop: '0.5rem',
                      borderLeft: '2px solid #00cc66',
                    }}>
                      <p style={{ margin: '0', color: '#00cc66', fontSize: '0.85rem', fontWeight: 'bold' }}>Réponse du support:</p>
                      <p style={{ margin: '0.3rem 0', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        {ticket.response}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Support;
