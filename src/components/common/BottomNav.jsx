import React from 'react';
import { soundFx } from '../../utils/audio';
import { Home, MapPin, Code2, Award, User } from 'lucide-react';

export const BottomNav = ({ currentView, setView }) => {
  const items = [
    { id: 'landing', label: 'Home', icon: <Home size={20} /> },
    { id: 'map', label: 'Map', icon: <MapPin size={20} /> },
    { id: 'sandbox', label: 'Code', icon: <Code2 size={20} /> },
    { id: 'achievements', label: 'Rewards', icon: <Award size={20} /> },
    { id: 'profile', label: 'Profile', icon: <User size={20} /> }
  ];

  const handleClick = (id) => {
    soundFx.playClick();
    setView(id);
  };

  return (
    <>
      <style>{`
        .mobile-bottom-nav {
          display: none;
        }
        @media (max-width: 768px) {
          .mobile-bottom-nav {
            display: flex !important;
          }
        }
      `}</style>

      <nav 
        className="mobile-bottom-nav"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          height: '62px',
          background: 'rgba(11, 17, 32, 0.96)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          zIndex: 45,
          justifyContent: 'space-around',
          alignItems: 'center',
          padding: '0 8px',
          boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.4)'
        }}
      >
        {items.map((item) => {
          const isActive = currentView === item.id || (item.id === 'map' && (currentView === 'map' || currentView === 'world' || currentView === 'level'));
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item.id)}
              style={{
                background: 'transparent',
                border: 'none',
                color: isActive ? '#00D2FF' : '#94A3B8',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '3px',
                cursor: 'pointer',
                padding: '6px 12px',
                borderRadius: '12px',
                transition: 'all 0.15s ease',
                flex: 1,
                maxWidth: '72px'
              }}
            >
              <div style={{
                transform: isActive ? 'scale(1.15)' : 'scale(1)',
                transition: 'transform 0.15s'
              }}>
                {item.icon}
              </div>
              <span style={{
                fontSize: '0.68rem',
                fontFamily: 'var(--font-game)',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.2px'
              }}>
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
