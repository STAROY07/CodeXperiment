import React from 'react';
import { useGame } from '../../context/GameContext';
import { WORLDS } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { 
  Lock, 
  CheckCircle2, 
  Star, 
  Play, 
  Sparkles, 
  Atom, 
  Palette, 
  Zap, 
  Bug, 
  Layout, 
  Crown,
  ChevronRight,
  ArrowRight,
  ShieldAlert
} from 'lucide-react';

export const WorldMap = ({ onSelectWorld, onSelectLevel }) => {
  const { gameState, unlockAllLevels } = useGame();

  const getWorldIcon = (iconName, color) => {
    switch (iconName) {
      case 'Atom': return <Atom size={28} color={color} />;
      case 'Palette': return <Palette size={28} color={color} />;
      case 'Zap': return <Zap size={28} color={color} />;
      case 'Bug': return <Bug size={28} color={color} />;
      case 'Layout': return <Layout size={28} color={color} />;
      case 'Crown': return <Crown size={28} color={color} />;
      default: return <Sparkles size={28} color={color} />;
    }
  };

  const handleWorldClick = (world) => {
    const isUnlocked = world.levels.some(l => gameState.unlockedLevels.includes(l.id));
    if (!isUnlocked) {
      soundFx.playError();
      return;
    }
    soundFx.playClick();
    onSelectWorld(world.id);
  };

  return (
    <div className="page-container">
      
      {/* Header Banner */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(2, 132, 199, 0.1)',
          border: '1.5px solid rgba(2, 132, 199, 0.3)',
          padding: '6px 16px',
          borderRadius: '30px',
          marginBottom: '12px'
        }}>
          <Sparkles size={16} color="#0284C7" />
          <span style={{ fontSize: '0.82rem', color: '#0284C7', fontWeight: 800, letterSpacing: '0.5px' }}>
            CYBER-LABORATORY DISCOVERY ROADMAP
          </span>
        </div>

        <h1 style={{
          fontSize: 'clamp(2.2rem, 5vw, 3.2rem)',
          color: '#0F172A',
          marginBottom: '10px',
          fontWeight: 900
        }}>
          GAME MAP
        </h1>

        <p style={{
          fontSize: '1.15rem',
          color: '#64748B',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          Choose your next experiment. Unlock worlds in sequence or practice in completed labs.
        </p>
      </div>

      {/* 6 Large Spacious World Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
        gap: '28px',
        marginBottom: '48px'
      }}>
        {WORLDS.map((world) => {
          const isWorldUnlocked = world.levels.some(l => gameState.unlockedLevels.includes(l.id));
          const completedCount = world.levels.filter(l => gameState.completedLevels[l.id]).length;
          const totalLevels = world.levels.length;
          const progressPercent = Math.round((completedCount / totalLevels) * 100);
          const isAllCompleted = completedCount === totalLevels;
          const totalXp = world.levels.reduce((acc, l) => acc + (l.xpReward || 30), 0);

          return (
            <div
              key={world.id}
              onClick={() => handleWorldClick(world)}
              className="world-card"
              style={{
                background: isWorldUnlocked ? 'var(--bg-card-dark)' : 'rgba(15, 23, 42, 0.75)',
                border: isWorldUnlocked ? `2px solid ${world.color}` : '2px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '28px',
                padding: '32px 28px',
                boxShadow: isWorldUnlocked ? `0 16px 40px rgba(0,0,0,0.35), 0 0 25px ${world.glowColor}` : '0 8px 20px rgba(0,0,0,0.2)',
                cursor: isWorldUnlocked ? 'pointer' : 'not-allowed',
                opacity: isWorldUnlocked ? 1 : 0.6,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '340px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Background ambient glow */}
              {isWorldUnlocked && (
                <div style={{
                  position: 'absolute',
                  top: '-50px',
                  right: '-50px',
                  width: '180px',
                  height: '180px',
                  borderRadius: '50%',
                  background: world.glowColor,
                  filter: 'blur(50px)',
                  opacity: 0.6,
                  pointerEvents: 'none'
                }} />
              )}

              {/* Card Top: World Number & Unlock Status */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(0, 0, 0, 0.5)',
                    padding: '6px 14px',
                    borderRadius: '14px',
                    border: `1px solid ${world.color}44`
                  }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 800, color: world.color, letterSpacing: '0.4px' }}>
                      WORLD 0{world.number}
                    </span>
                  </div>

                  {isAllCompleted ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#10B981',
                      border: '1px solid #10B981',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 800
                    }}>
                      <CheckCircle2 size={15} />
                      <span>MASTERED</span>
                    </div>
                  ) : isWorldUnlocked ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: `${world.color}22`,
                      color: world.color,
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 800
                    }}>
                      <span>{completedCount}/{totalLevels} LABS</span>
                    </div>
                  ) : (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: '#94A3B8',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 700
                    }}>
                      <Lock size={14} />
                      <span>LOCKED</span>
                    </div>
                  )}
                </div>

                {/* World Icon & Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '14px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    background: `${world.color}22`,
                    border: `2px solid ${world.color}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 0 20px ${world.glowColor}`
                  }}>
                    {getWorldIcon(world.icon, world.color)}
                  </div>

                  <div>
                    <h2 style={{
                      fontSize: '1.65rem',
                      color: '#FFFFFF',
                      lineHeight: 1.2,
                      marginBottom: '4px'
                    }}>
                      {world.title}
                    </h2>
                    <span style={{ fontSize: '0.85rem', color: world.color, fontWeight: 700 }}>
                      {world.tagline}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p style={{
                  fontSize: '0.96rem',
                  color: '#94A3B8',
                  lineHeight: 1.55,
                  marginBottom: '20px'
                }}>
                  {world.mascotMessage}
                </p>
              </div>

              {/* Card Bottom: Progress Bar & Enter Action */}
              <div>
                {/* Progress bar */}
                <div style={{ marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#CBD5E1', marginBottom: '6px', fontWeight: 600 }}>
                    <span>World Progress</span>
                    <span style={{ color: world.color, fontWeight: 800 }}>{progressPercent}%</span>
                  </div>
                  <div style={{ height: '8px', background: 'rgba(0, 0, 0, 0.6)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      height: '100%',
                      width: `${progressPercent}%`,
                      background: `linear-gradient(90deg, ${world.color}, #FFFFFF)`,
                      boxShadow: `0 0 10px ${world.color}`,
                      transition: 'width 0.4s ease'
                    }} />
                  </div>
                </div>

                {/* Rewards & Action Button */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.1)'
                }}>
                  <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', fontWeight: 800 }}>
                    <span style={{ color: 'var(--neon-cyan)' }}>+{totalXp} XP</span>
                    <span style={{ color: '#FFD700' }}>🪙 +100</span>
                  </div>

                  <button
                    style={{
                      background: isWorldUnlocked ? world.color : 'rgba(255,255,255,0.08)',
                      color: isWorldUnlocked ? '#000000' : '#94A3B8',
                      fontFamily: 'var(--font-game)',
                      fontSize: '0.95rem',
                      fontWeight: 800,
                      padding: '10px 20px',
                      borderRadius: '50px',
                      border: 'none',
                      cursor: isWorldUnlocked ? 'pointer' : 'not-allowed',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      boxShadow: isWorldUnlocked ? `0 4px 15px ${world.glowColor}` : 'none'
                    }}
                  >
                    <span>{isWorldUnlocked ? 'ENTER WORLD' : 'LOCKED'}</span>
                    {isWorldUnlocked ? <ArrowRight size={16} /> : <Lock size={14} />}
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Teacher / Demo Unlock Helper Button */}
      <div style={{ textAlign: 'center', paddingTop: '10px' }}>
        <button
          onClick={unlockAllLevels}
          className="btn-game-secondary"
          style={{ fontSize: '0.88rem', color: '#64748B', padding: '10px 20px' }}
        >
          <span>⚡ Unlock All Worlds & Labs (Teacher / Evaluation Mode)</span>
        </button>
      </div>

    </div>
  );
};
