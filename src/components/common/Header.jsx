import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { 
  Sparkles, 
  Coins, 
  Flame, 
  Volume2, 
  VolumeX, 
  User, 
  Menu, 
  X, 
  MapPin, 
  Trophy, 
  School, 
  BookOpen, 
  Code2,
  Home,
  Award,
  Settings,
  HelpCircle
} from 'lucide-react';

export const Header = ({ currentView, setView }) => {
  const { gameState, toggleSound } = useGame();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home', icon: <Home size={18} /> },
    { id: 'map', label: 'Game Map', icon: <MapPin size={18} /> },
    { id: 'sandbox', label: 'Code Lab', icon: <Code2 size={18} /> },
    { id: 'leaderboard', label: 'Ranks', icon: <Trophy size={18} /> },
    { id: 'achievements', label: 'Achievements', icon: <Award size={18} /> },
    { id: 'assessment', label: 'CEP Quiz', icon: <BookOpen size={18} /> },
  ];

  const handleNavClick = (viewId) => {
    soundFx.playClick();
    setView(viewId);
    setMobileMenuOpen(false);
  };

  const handleSoundToggle = () => {
    toggleSound();
    soundFx.playClick();
  };

  return (
    <header style={{
      background: 'var(--bg-header-navy)',
      borderBottom: '1.5px solid rgba(255, 255, 255, 0.1)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)'
    }}>
      <div style={{
        maxWidth: '1360px',
        margin: '0 auto',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px'
      }}>
        
        {/* Brand Logo & Title */}
        <div 
          onClick={() => handleNavClick('landing')}
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '12px', 
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          <img 
            src="/assets/codexperiment-logo.png" 
            alt="CodeXperiment Logo" 
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              objectFit: 'cover',
              boxShadow: '0 0 16px rgba(0, 210, 255, 0.5)',
              border: '2px solid #00D2FF'
            }}
          />
          <div>
            <div style={{
              fontFamily: 'var(--font-game)',
              fontSize: '1.35rem',
              fontWeight: 800,
              color: '#FFFFFF',
              lineHeight: 1.1,
              letterSpacing: '0.4px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <span>Code</span><span style={{ color: 'var(--neon-cyan)' }}>Xperiment</span>
            </div>
            <div style={{
              fontSize: '0.72rem',
              color: '#94A3B8',
              fontWeight: 600,
              letterSpacing: '0.3px'
            }}>
              Play. Experiment. Code. Level Up.
            </div>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: '6px'
        }} className="desktop-nav">
          {navItems.map((item) => {
            const isActive = currentView === item.id || (item.id === 'map' && (currentView === 'map' || currentView === 'world' || currentView === 'level'));
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                style={{
                  background: isActive ? 'rgba(0, 210, 255, 0.15)' : 'transparent',
                  color: isActive ? '#00D2FF' : '#CBD5E1',
                  border: isActive ? '1px solid rgba(0, 210, 255, 0.4)' : '1px solid transparent',
                  padding: '8px 16px',
                  borderRadius: '24px',
                  fontFamily: 'var(--font-game)',
                  fontSize: '0.95rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  transition: 'all 0.15s ease'
                }}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Stats & Profile Pills */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          
          {/* Audio Toggle */}
          <button
            onClick={handleSoundToggle}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              color: gameState.soundEnabled ? '#00D2FF' : '#94A3B8',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              transition: 'all 0.15s'
            }}
            title={gameState.soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
          >
            {gameState.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Streak Flame */}
          <div style={{
            background: 'rgba(255, 107, 53, 0.15)',
            border: '1px solid rgba(255, 107, 53, 0.35)',
            color: '#FF6B35',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <Flame size={16} fill="#FF6B35" />
            <span>{gameState.streak}d</span>
          </div>

          {/* Coin Counter */}
          <div style={{
            background: 'rgba(255, 215, 0, 0.15)',
            border: '1px solid rgba(255, 215, 0, 0.35)',
            color: '#FFD700',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>🪙</span>
            <span>{gameState.coins}</span>
          </div>

          {/* XP & Level Meter (Desktop) */}
          <div className="desktop-stat-pill" style={{
            background: 'rgba(0, 210, 255, 0.1)',
            border: '1px solid rgba(0, 210, 255, 0.3)',
            padding: '6px 14px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}>
            <div style={{
              background: '#00D2FF',
              color: '#000000',
              fontWeight: 800,
              fontSize: '0.75rem',
              padding: '2px 8px',
              borderRadius: '10px'
            }}>
              LVL {gameState.level}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#FFFFFF', fontWeight: 700 }}>
              {gameState.xp} XP
            </div>
          </div>

          {/* Settings Button */}
          <button
            onClick={() => handleNavClick('settings')}
            style={{
              background: currentView === 'settings' ? 'rgba(0, 210, 255, 0.2)' : 'rgba(255, 255, 255, 0.08)',
              border: currentView === 'settings' ? '1px solid #00D2FF' : '1px solid rgba(255, 255, 255, 0.12)',
              color: currentView === 'settings' ? '#00D2FF' : '#CBD5E1',
              padding: '8px',
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px'
            }}
            title="Game Settings"
          >
            <Settings size={18} />
          </button>

          {/* Profile Pill */}
          <button
            onClick={() => handleNavClick('profile')}
            style={{
              background: currentView === 'profile' ? 'linear-gradient(135deg, #00D2FF, #8B5CF6)' : 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              padding: '4px 12px 4px 6px',
              borderRadius: '24px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              cursor: 'pointer',
              color: '#FFFFFF'
            }}
          >
            <div style={{
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: '#0F172A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px'
            }}>
              {gameState.avatar}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700 }} className="desktop-stat-pill">
              {gameState.playerName}
            </span>
          </button>

          {/* Mobile Menu Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-btn"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              color: '#FFFFFF',
              padding: '8px',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

        </div>

      </div>

      {/* Responsive Styles Injection */}
      <style>{`
        @media (min-width: 960px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
          .desktop-stat-pill { display: flex !important; }
        }
        @media (max-width: 959px) {
          .desktop-stat-pill { display: none !important; }
        }
      `}</style>

      {/* Mobile Animated Dropdown Drawer */}
      {mobileMenuOpen && (
        <div style={{
          background: 'rgba(11, 17, 32, 0.98)',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          borderBottom: '2px solid var(--neon-cyan)',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          animation: 'slideDownMenu 0.2s ease-out',
          boxShadow: '0 20px 40px rgba(0,0,0,0.7)'
        }}>
          {/* Mini User Profile Card */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 16px',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '16px',
            marginBottom: '6px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '28px' }}>{gameState.avatar}</span>
              <div>
                <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1rem' }}>{gameState.playerName}</div>
                <div style={{ fontSize: '0.75rem', color: '#00D2FF' }}>Level {gameState.level} • {gameState.rank}</div>
              </div>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.85rem', color: '#FFD700', fontWeight: 800 }}>
              {gameState.xp} XP
            </div>
          </div>

          {/* Navigation Route Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  style={{
                    background: isActive ? 'rgba(0, 210, 255, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                    color: isActive ? '#00D2FF' : '#F1F5F9',
                    border: isActive ? '1.5px solid #00D2FF' : '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '12px 14px',
                    borderRadius: '14px',
                    fontFamily: 'var(--font-game)',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    textAlign: 'left'
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Additional Secondary Links */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '6px' }}>
            <button
              onClick={() => handleNavClick('teacher')}
              style={{
                background: currentView === 'teacher' ? 'rgba(255, 107, 53, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                color: currentView === 'teacher' ? '#FF6B35' : '#CBD5E1',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '10px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <School size={16} />
              <span>Teacher</span>
            </button>

            <button
              onClick={() => handleNavClick('settings')}
              style={{
                background: currentView === 'settings' ? 'rgba(0, 210, 255, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                color: currentView === 'settings' ? '#00D2FF' : '#CBD5E1',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '10px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <Settings size={16} />
              <span>Settings</span>
            </button>

            <button
              onClick={() => handleNavClick('help')}
              style={{
                background: currentView === 'help' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.04)',
                color: currentView === 'help' ? '#10B981' : '#CBD5E1',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '10px',
                borderRadius: '12px',
                fontSize: '0.82rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <HelpCircle size={16} />
              <span>Help</span>
            </button>
          </div>

        </div>
      )}
    </header>
  );
};
