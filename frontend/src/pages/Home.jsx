import React from 'react';
import { Link } from 'react-router-dom';
import Scene3D from '../components/Scene3D';
import { PlaneTakeoff } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ paddingTop: '80px', textAlign: 'center' }}>
      <div className="container">
        <h1 className="neon-text" style={{ fontSize: '3.5rem', marginTop: '2rem' }}>
          Explorez le Monde. Autrement.
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '1rem auto' }}>
          L'agence de voyage la plus moderne du Togo. Réservez vos billets en quelques clics avec une interface futuriste et fluide.
        </p>
        
        <Scene3D />

        <div style={{ marginTop: '2rem', marginBottom: '4rem' }}>
          <Link to="/dashboard" className="btn-solid" style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
            <PlaneTakeoff />
            Voir les Trajets
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
