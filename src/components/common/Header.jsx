import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { 
  Sparkles, 
  Coins, 
  Flame, 
  Volume2, 
  VolumeX, 
  Map, 
  Code2, 
  GraduationCap, 
  Trophy, 
  User, 
  School,
  Star,
  Menu,
  X,
  ChevronRight
} from 'lucide-react';

export const Header = ({ currentView, setView }) => {
  const { gameState, toggleSound, getXpForNextLevel } = useGame();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const xpNext = getXpForNextLevel(gameState.level);
  const xpPercent = Math.min(100, Math.round((gameState.xp / xpNext) * 100));

  const handleNav = (viewName) => {
    soundFx.playClick();
    setView(viewName);
    setMobileMenuOpen(false);
  };

  const navItems = [
    { id: 'map', label: 'Game Map', icon: <Map size={18} color="#00D2FF" />, color: '#00D2FF' },
    { id: 'sandbox', label: 'Code Lab', icon: <Code2 size={18} color="#A855F7" />, color: '#A855F7' },
    { id: 'assessment', label: 'CEP Quiz', icon: <GraduationCap size={18} color="#F59E0B" />, color: '#F59E0B' },
    { id: 'leaderboard', label: 'Ranks', icon: <Trophy size={18} color="#10B981" />, color: '#10B981' },
    { id: 'teacher', label: 'Teacher Analytics', icon: <School size={18} color="#FF6B35" />, color: '#FF6B35' },
  ];

  return (
    <>
      <header className="glass-panel" style={{
        position: 'sticky',
        top: '10px',
        margin: '0 auto 20px auto',
        maxWidth: '1280px',
        width: 'calc(100% - 24px)',
        padding: '10px 16px',
        borderRadius: '24px',
        zIndex: 60,
        border: '1.5px solid rgba(0, 210, 255, 0.35)',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(0, 210, 255, 0.15)',
        background: 'rgba(15, 23, 42, 0.94)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px'
        }}>
          
          {/* Left: Brand Logo & Title */}
          <div 
            onClick={() => handleNav('landing')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              transition: 'transform 0.2s ease',
              flexShrink: 0
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img 
              src="/assets/codexperiment-logo.png" 
              alt="CodeXperiment Logo" 
              style={{
                width: '42px',
                height: '42px',
                objectFit: 'contain',
                borderRadius: '50%',
                boxShadow: '0 0 15px rgba(0, 210, 255, 0.5)',
                border: '1.5px solid #00D2FF'
              }}
            />
            <div>
              <div style={{
                fontFamily: 'var(--font-game)',
                fontSize: '1.35rem',
                fontWeight: 800,
                letterSpacing: '0.4px',
                background: 'linear-gradient(90deg, #00D2FF, #FFD700, #FF6B35)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                lineHeight: 1.1
              }}>
                CodeXperiment
                <span style={{ fontSize: '0.85rem', WebkitTextFillColor: '#38BDF8' }}>&lt;/&gt;</span>
              </div>
              <div className="desktop-only" style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 600, letterSpacing: '0.2px' }}>
                Play. Experiment. Code. Level Up.
              </div>
            </div>
          </div>

          {/* Desktop Navigation Tabs (Hidden on mobile < 900px) */}
          <nav className="header-desktop-nav" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap'
          }}>
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`btn-dark-secondary ${isActive ? 'active' : ''}`}
                  style={{
                    padding: '6px 14px',
                    fontSize: '0.88rem',
                    backgroundColor: isActive ? 'rgba(0, 210, 255, 0.18)' : 'rgba(255, 255, 255, 0.05)',
                    borderColor: isActive ? item.color : 'var(--border-glass-dark)',
                    color: isActive ? '#FFFFFF' : '#CBD5E1'
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Stats & Controls (Desktop) */}
          <div className="header-desktop-stats" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            
            {/* XP Meter */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.45)',
              padding: '4px 10px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              width: '100px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', fontWeight: 'bold' }}>
                <span style={{ color: 'var(--neon-cyan)' }}>LVL {gameState.level}</span>
                <span style={{ color: '#94A3B8' }}>{gameState.xp}/{xpNext}</span>
              </div>
              <div style={{
                height: '5px',
                width: '100%',
                background: '#1E293B',
                borderRadius: '3px',
                overflow: 'hidden',
                marginTop: '2px'
              }}>
                <div style={{
                  height: '100%',
                  width: `${xpPercent}%`,
                  background: 'linear-gradient(90deg, #00D2FF, #38BDF8)',
                  transition: 'width 0.4s ease'
                }} />
              </div>
            </div>

            {/* Coins */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(245, 158, 11, 0.15)',
              padding: '5px 10px',
              borderRadius: '16px',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#FFD700',
              fontFamily: 'var(--font-game)',
              fontSize: '0.9rem',
              fontWeight: 700
            }}>
              <Coins size={15} />
              <span>{gameState.coins}</span>
            </div>

            {/* Streak */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(255, 107, 53, 0.15)',
              padding: '5px 8px',
              borderRadius: '16px',
              border: '1px solid rgba(255, 107, 53, 0.4)',
              color: '#FF6B35',
              fontFamily: 'var(--font-game)',
              fontSize: '0.9rem',
              fontWeight: 700
            }}>
              <Flame size={15} />
              <span>{gameState.streak}d</span>
            </div>

            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--border-glass-dark)',
                color: gameState.soundEnabled ? 'var(--neon-cyan)' : '#64748B',
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              title={gameState.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
            >
              {gameState.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Profile Avatar Pill */}
            <div
              onClick={() => handleNav('profile')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.25), rgba(0, 210, 255, 0.25))',
                border: '1.5px solid rgba(139, 92, 246, 0.5)',
                padding: '4px 10px 4px 6px',
                borderRadius: '20px',
                cursor: 'pointer',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
              <span style={{ fontSize: '1.15rem' }}>{gameState.avatar}</span>
              <span style={{
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#F8FAFC',
                maxWidth: '75px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}>
                {gameState.playerName}
              </span>
            </div>

          </div>

          {/* Mobile Right Controls: Compact Coin Pill + Hamburger Button (< 900px) */}
          <div className="header-mobile-controls" style={{ display: 'none', alignItems: 'center', gap: '8px' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'rgba(245, 158, 11, 0.15)',
              padding: '4px 8px',
              borderRadius: '14px',
              border: '1px solid rgba(245, 158, 11, 0.4)',
              color: '#FFD700',
              fontFamily: 'var(--font-game)',
              fontSize: '0.85rem',
              fontWeight: 700
            }}>
              <Coins size={14} />
              <span>{gameState.coins}</span>
            </div>

            <button
              onClick={() => {
                soundFx.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: mobileMenuOpen ? 'rgba(0, 210, 255, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                border: mobileMenuOpen ? '1.5px solid var(--neon-cyan)' : '1px solid var(--border-glass-dark)',
                color: mobileMenuOpen ? 'var(--neon-cyan)' : '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Animated Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div 
          className="animate-slide-down glass-panel-dark"
          style={{
            position: 'fixed',
            top: '74px',
            left: '12px',
            right: '12px',
            zIndex: 55,
            padding: '18px',
            borderRadius: '22px',
            border: '2px solid rgba(0, 210, 255, 0.4)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 210, 255, 0.25)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            maxHeight: 'calc(100vh - 90px)',
            overflowY: 'auto'
          }}
        >
          {/* User Mini Profile Card in Drawer */}
          <div 
            onClick={() => handleNav('profile')}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px 14px',
              background: 'rgba(0, 0, 0, 0.4)',
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #A855F7, #00D2FF)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px'
              }}>
                {gameState.avatar}
              </div>
              <div>
                <div style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.95rem' }}>
                  {gameState.playerName}
                </div>
                <div style={{ color: 'var(--neon-cyan)', fontSize: '0.75rem', fontWeight: 600 }}>
                  LVL {gameState.level} • {gameState.rank}
                </div>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: '#FF6B35', fontSize: '0.85rem', fontWeight: 700 }}>🔥 {gameState.streak}d</span>
              <ChevronRight size={16} color="#94A3B8" />
            </div>
          </div>

          {/* Navigation Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    background: isActive ? 'rgba(0, 210, 255, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                    border: isActive ? `1.5px solid ${item.color}` : '1px solid rgba(255, 255, 255, 0.06)',
                    color: isActive ? '#FFFFFF' : '#CBD5E1',
                    fontFamily: 'var(--font-game)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {item.icon}
                    <span>{item.label}</span>
                  </div>
                  {isActive && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }} />}
                </button>
              );
            })}
          </div>

          {/* Drawer Footer: Sound & Profile Switcher */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '10px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <button
              onClick={() => handleNav('profile')}
              className="btn-game-secondary"
              style={{ padding: '8px 16px', fontSize: '0.85rem' }}
            >
              <User size={16} color="#00D2FF" />
              <span>Edit Profile</span>
            </button>

            <button
              onClick={toggleSound}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: gameState.soundEnabled ? 'var(--neon-cyan)' : '#94A3B8',
                padding: '8px 14px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {gameState.soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span>{gameState.soundEnabled ? 'Audio On' : 'Muted'}</span>
            </button>
          </div>

        </div>
      )}

      {/* Responsive Header CSS Switcher */}
      <style>{`
        @media (max-width: 900px) {
          .header-desktop-nav,
          .header-desktop-stats {
            display: none !important;
          }
          .header-mobile-controls {
            display: flex !important;
          }
          .desktop-only {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};
