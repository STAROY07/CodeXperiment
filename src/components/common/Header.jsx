import React from 'react';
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
  ChevronRight
} from 'lucide-react';

export const Header = ({ currentView, setView }) => {
  const { gameState, toggleSound, getXpForNextLevel } = useGame();

  const xpNext = getXpForNextLevel(gameState.level);
  const xpPercent = Math.min(100, Math.round((gameState.xp / xpNext) * 100));

  const handleNav = (viewName) => {
    soundFx.playClick();
    setView(viewName);
  };

  return (
    <header className="glass-panel" style={{
      position: 'sticky',
      top: '10px',
      margin: '0 auto 20px auto',
      maxWidth: '1280px',
      width: 'calc(100% - 24px)',
      padding: '10px 16px',
      borderRadius: '24px',
      zIndex: 50,
      border: '1.5px solid rgba(0, 210, 255, 0.25)',
      boxShadow: '0 8px 30px rgba(0,0,0,0.5), 0 0 20px rgba(0, 210, 255, 0.1)'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        
        {/* Left: Brand Logo */}
        <div 
          onClick={() => handleNav('landing')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #00d2ff, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 15px rgba(0, 210, 255, 0.5)',
            fontSize: '22px'
          }}>
            🧪
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-game)',
              fontSize: '1.4rem',
              fontWeight: 800,
              letterSpacing: '0.5px',
              background: 'linear-gradient(90deg, #00d2ff, #ffd700, #ff6b35)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              CodeXperiment
              <span style={{ fontSize: '0.9rem', WebkitTextFillColor: '#38bdf8' }}>&lt;/&gt;</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600 }}>
              Play • Experiment • Code
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <button
            onClick={() => handleNav('map')}
            className={`btn-game-secondary ${currentView === 'map' ? 'active' : ''}`}
            style={{
              padding: '6px 14px',
              fontSize: '0.9rem',
              backgroundColor: currentView === 'map' ? 'rgba(0, 210, 255, 0.2)' : 'transparent',
              borderColor: currentView === 'map' ? 'var(--neon-cyan)' : 'var(--border-glass)'
            }}
          >
            <Map size={16} color="#00d2ff" />
            <span>Game Map</span>
          </button>

          <button
            onClick={() => handleNav('sandbox')}
            className="btn-game-secondary"
            style={{
              padding: '6px 14px',
              fontSize: '0.9rem',
              backgroundColor: currentView === 'sandbox' ? 'rgba(168, 85, 247, 0.2)' : 'transparent',
              borderColor: currentView === 'sandbox' ? 'var(--neon-purple)' : 'var(--border-glass)'
            }}
          >
            <Code2 size={16} color="#a855f7" />
            <span>Code Lab</span>
          </button>

          <button
            onClick={() => handleNav('assessment')}
            className="btn-game-secondary"
            style={{
              padding: '6px 14px',
              fontSize: '0.9rem',
              backgroundColor: currentView === 'assessment' ? 'rgba(255, 215, 0, 0.2)' : 'transparent',
              borderColor: currentView === 'assessment' ? 'var(--neon-yellow)' : 'var(--border-glass)'
            }}
          >
            <GraduationCap size={16} color="#ffd700" />
            <span>CEP Quiz</span>
          </button>

          <button
            onClick={() => handleNav('leaderboard')}
            className="btn-game-secondary"
            style={{
              padding: '6px 14px',
              fontSize: '0.9rem',
              backgroundColor: currentView === 'leaderboard' ? 'rgba(16, 185, 129, 0.2)' : 'transparent',
              borderColor: currentView === 'leaderboard' ? 'var(--neon-green)' : 'var(--border-glass)'
            }}
          >
            <Trophy size={16} color="#10b981" />
            <span>Ranks</span>
          </button>

          <button
            onClick={() => handleNav('teacher')}
            className="btn-game-secondary"
            style={{
              padding: '6px 14px',
              fontSize: '0.9rem',
              backgroundColor: currentView === 'teacher' ? 'rgba(255, 107, 53, 0.2)' : 'transparent',
              borderColor: currentView === 'teacher' ? 'var(--neon-orange)' : 'var(--border-glass)'
            }}
          >
            <School size={16} color="#ff6b35" />
            <span>Teacher Analytics</span>
          </button>
        </nav>

        {/* Right Stats: Player, Level, XP, Coins, Streak */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* XP Meter */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            padding: '4px 10px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            width: '110px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', fontWeight: 'bold' }}>
              <span style={{ color: 'var(--neon-cyan)' }}>LVL {gameState.level}</span>
              <span style={{ color: 'var(--text-muted)' }}>{gameState.xp}/{xpNext}</span>
            </div>
            <div style={{
              height: '6px',
              width: '100%',
              background: '#1e293b',
              borderRadius: '3px',
              overflow: 'hidden',
              marginTop: '2px'
            }}>
              <div style={{
                height: '100%',
                width: `${xpPercent}%`,
                background: 'linear-gradient(90deg, #00d2ff, #38bdf8)',
                transition: 'width 0.4s ease'
              }} />
            </div>
          </div>

          {/* Coins */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(255, 215, 0, 0.12)',
            padding: '6px 12px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            color: '#ffd700',
            fontFamily: 'var(--font-game)',
            fontSize: '0.95rem',
            fontWeight: 700
          }}>
            <Coins size={16} />
            <span>{gameState.coins}</span>
          </div>

          {/* Streak */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            background: 'rgba(255, 107, 53, 0.12)',
            padding: '6px 10px',
            borderRadius: '16px',
            border: '1px solid rgba(255, 107, 53, 0.3)',
            color: '#ff6b35',
            fontFamily: 'var(--font-game)',
            fontSize: '0.95rem',
            fontWeight: 700
          }}>
            <Flame size={16} />
            <span>{gameState.streak}d</span>
          </div>

          {/* Audio Toggle */}
          <button
            onClick={toggleSound}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid var(--border-glass)',
              color: gameState.soundEnabled ? 'var(--neon-cyan)' : 'var(--text-muted)',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            title={gameState.soundEnabled ? 'Mute Sound' : 'Unmute Sound'}
          >
            {gameState.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>

          {/* Profile Avatar Clicker */}
          <div
            onClick={() => handleNav('profile')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(0, 210, 255, 0.2))',
              border: '1.5px solid rgba(168, 85, 247, 0.5)',
              padding: '4px 10px 4px 6px',
              borderRadius: '20px',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <span style={{ fontSize: '1.2rem' }}>{gameState.avatar}</span>
            <span style={{
              fontSize: '0.85rem',
              fontWeight: 700,
              color: '#f8fafc',
              maxWidth: '85px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap'
            }}>
              {gameState.playerName}
            </span>
          </div>

        </div>

      </div>
    </header>
  );
};
