import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BookOpen, X, Eye, Printer } from 'lucide-react';

const MesReservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [invoice, setInvoice] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      navigate('/login');
      return;
    }
    fetchReservations();
  }, [navigate]);

  const fetchReservations = async () => {
    try {
      setLoading(true);
      const userId = localStorage.getItem('userId');
      const res = await axios.get(`http://localhost:8085/api/orders/user/${userId}`);
      setReservations(res.data);
    } catch (err) {
      console.error('Erreur lors de la récupération des réservations:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchInvoice = async (orderId) => {
    try {
      const res = await axios.get(`http://localhost:8086/api/invoices/order/${orderId}`);
      setInvoice(res.data);
    } catch (err) {
      console.error('Erreur lors de la récupération de la facture:', err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING': return '#ff9800';
      case 'CONFIRMED': return '#2196f3';
      case 'COMPLETED': return '#4caf50';
      case 'CANCELLED': return '#f44336';
      default: return '#666';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'PENDING': return '⏳ En attente';
      case 'CONFIRMED': return '✅ Confirmée';
      case 'COMPLETED': return '🏁 Complétée';
      case 'CANCELLED': return '❌ Annulée';
      default: return status;
    }
  };

  const handleViewDetails = (reservation) => {
    setSelectedReservation(reservation);
    fetchInvoice(reservation.id);
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <p>Chargement des réservations...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '120px', paddingBottom: '50px' }}>
      <h1 className="neon-text" style={{ marginBottom: '2rem', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        <BookOpen size={32} /> Mes Réservations
      </h1>

      {reservations.length === 0 ? (
        <div className="glass-panel" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>Aucune réservation trouvée.</p>
          <button className="btn-solid" onClick={() => navigate('/dashboard')}>
            Faire une réservation
          </button>
        </div>
      ) : (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {reservations.map(reservation => (
              <div
                key={reservation.id}
                className="glass-panel"
                style={{ padding: '1.5rem', borderLeft: `4px solid ${getStatusColor(reservation.status)}` }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'center' }}>
                  <div>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#00f3ff' }}>
                      Réservation #{reservation.id}
                    </h3>
                    <p style={{ margin: '0.3rem 0', color: 'var(--text-secondary)' }}>
                      <strong>{reservation.departure}</strong> → <strong>{reservation.destination}</strong>
                    </p>
                    <p style={{ margin: '0.3rem 0', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                      {new Date(reservation.departureDate).toLocaleDateString('fr-FR')}
                    </p>
                  </div>

                  <div>
                    <p style={{ margin: '0.3rem 0', color: 'var(--text-secondary)' }}>
                      <strong>{reservation.numberOfPassengers}</strong> passager(s) - <strong>{reservation.classType}</strong>
                    </p>
                    <p style={{ margin: '0.3rem 0', color: 'var(--primary-blue)', fontWeight: 'bold', fontSize: '1.2rem' }}>
                      {reservation.totalPrice?.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }) || 'N/A'}
                    </p>
                    <p style={{ margin: '0.5rem 0', color: getStatusColor(reservation.status), fontWeight: 'bold' }}>
                      {getStatusLabel(reservation.status)}
                    </p>
                  </div>

                  <button
                    className="btn-outline"
                    onClick={() => handleViewDetails(reservation)}
                    style={{ padding: '0.8rem 1.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <Eye size={18} /> Détails
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal détails */}
      {selectedReservation && (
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
          zIndex: 1000,
        }}>
          <div className="glass-panel" style={{
            maxWidth: '600px',
            width: '90%',
            maxHeight: '80vh',
            overflowY: 'auto',
            position: 'relative',
          }}>
            <button
              onClick={() => setSelectedReservation(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'transparent',
                border: 'none',
                color: '#00f3ff',
                cursor: 'pointer',
                fontSize: '1.5rem',
                zIndex: 1001,
              }}
            >
              <X size={24} />
            </button>

            <h2 style={{ color: 'var(--primary-blue)', marginBottom: '1.5rem' }}>
              Détails de la réservation #{selectedReservation.id}
            </h2>

            {/* Informations générales */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#00f3ff', fontSize: '1rem', marginBottom: '1rem' }}>Itinéraire</h3>
              <div style={{
                background: 'rgba(0, 243, 255, 0.05)',
                padding: '1rem',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  <strong>De:</strong> {selectedReservation.departure}
                </p>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  <strong>À:</strong> {selectedReservation.destination}
                </p>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  <strong>Date:</strong> {new Date(selectedReservation.departureDate).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>

            {/* Détails du voyageur */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#00f3ff', fontSize: '1rem', marginBottom: '1rem' }}>Passagers</h3>
              <div style={{
                background: 'rgba(0, 243, 255, 0.05)',
                padding: '1rem',
                borderRadius: '8px',
              }}>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  <strong>Nombre:</strong> {selectedReservation.numberOfPassengers}
                </p>
                <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                  <strong>Classe:</strong> {selectedReservation.classType}
                </p>
              </div>
            </div>

            {/* Facture */}
            {invoice && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ color: '#00f3ff', fontSize: '1rem', marginBottom: '1rem' }}>Facture</h3>
                <div style={{
                  background: 'rgba(0, 243, 255, 0.05)',
                  padding: '1rem',
                  borderRadius: '8px',
                }}>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                    <strong>N°:</strong> {invoice.invoiceNumber}
                  </p>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                    <strong>Montant:</strong> {invoice.totalAmount?.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' }) || 'N/A'}
                  </p>
                  <p style={{ margin: '0.5rem 0', color: 'var(--text-secondary)' }}>
                    <strong>Statut:</strong> {invoice.status}
                  </p>
                </div>
              </div>
            )}

            {/* Statut */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ color: '#00f3ff', fontSize: '1rem', marginBottom: '1rem' }}>Statut</h3>
              <div style={{
                background: 'rgba(0, 243, 255, 0.05)',
                padding: '1rem',
                borderRadius: '8px',
                borderLeft: `4px solid ${getStatusColor(selectedReservation.status)}`,
              }}>
                <p style={{ margin: '0', color: getStatusColor(selectedReservation.status), fontWeight: 'bold' }}>
                  {getStatusLabel(selectedReservation.status)}
                </p>
              </div>
            </div>

            {/* Boutons */}
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between' }}>
              <button
                className="btn-outline"
                onClick={handlePrint}
                style={{ flex: 1, padding: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
              >
                <Printer size={18} /> Imprimer
              </button>
              <button
                className="btn-solid"
                onClick={() => setSelectedReservation(null)}
                style={{ flex: 1, padding: '0.8rem' }}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MesReservations;
