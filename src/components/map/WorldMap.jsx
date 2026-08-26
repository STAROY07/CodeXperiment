import React, { useState } from 'react';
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
  ShieldAlert,
  Flame
} from 'lucide-react';

export const WorldMap = ({ onSelectLevel }) => {
  const { gameState, setActiveWorld, unlockAllLevels } = useGame();
  const [selectedWorldId, setSelectedWorldId] = useState(gameState.activeWorldId || 'world-1');

  const activeWorld = WORLDS.find(w => w.id === selectedWorldId) || WORLDS[0];

  const handleWorldSelect = (worldId) => {
    soundFx.playClick();
    setSelectedWorldId(worldId);
    setActiveWorld(worldId);
  };

  const handleLevelClick = (level) => {
    const isUnlocked = gameState.unlockedLevels.includes(level.id);
    if (!isUnlocked) {
      soundFx.playError();
      return;
    }
    soundFx.playClick();
    onSelectLevel(level.id);
  };

  const getWorldIcon = (iconName, color) => {
    switch (iconName) {
      case 'Atom': return <Atom size={24} color={color} />;
      case 'Palette': return <Palette size={24} color={color} />;
      case 'Zap': return <Zap size={24} color={color} />;
      case 'Bug': return <Bug size={24} color={color} />;
      case 'Layout': return <Layout size={24} color={color} />;
      case 'Crown': return <Crown size={24} color={color} />;
      default: return <Sparkles size={24} color={color} />;
    }
  };

  // Calculate world progress
  const completedInWorld = activeWorld.levels.filter(l => gameState.completedLevels[l.id]).length;
  const progressPercent = Math.round((completedInWorld / activeWorld.levels.length) * 100);

  return (
    <div className="game-container" style={{ paddingBottom: '80px' }}>
      
      {/* Top World Navigation Tabs */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        overflowX: 'auto',
        padding: '10px 4px 20px 4px',
        marginBottom: '10px'
      }}>
        {WORLDS.map((world) => {
          const isSelected = world.id === selectedWorldId;
          const isWorldUnlocked = world.levels.some(l => gameState.unlockedLevels.includes(l.id));
          const allCompletedInWorld = world.levels.every(l => gameState.completedLevels[l.id]);

          return (
            <button
              key={world.id}
              onClick={() => handleWorldSelect(world.id)}
              style={{
                flex: '0 0 auto',
                background: isSelected ? `linear-gradient(135deg, ${world.color}33, rgba(15, 23, 42, 0.9))` : 'rgba(15, 23, 42, 0.6)',
                border: isSelected ? `2px solid ${world.color}` : '1.5px solid var(--border-glass)',
                borderRadius: '20px',
                padding: '10px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                color: isSelected ? '#ffffff' : 'var(--text-muted)',
                boxShadow: isSelected ? `0 0 20px ${world.glowColor}` : 'none',
                transition: 'all 0.25s ease'
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: isSelected ? world.color : 'rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {getWorldIcon(world.icon, isSelected ? '#000000' : world.color)}
              </div>

              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.72rem', color: isSelected ? world.color : 'var(--text-muted)', fontWeight: 800 }}>
                  WORLD {world.number}
                </div>
                <div style={{ fontFamily: 'var(--font-game)', fontSize: '0.95rem', fontWeight: 700 }}>
                  {world.title}
                </div>
              </div>

              {allCompletedInWorld && (
                <CheckCircle2 size={16} color="#10b981" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active World Banner */}
      <div 
        className="glass-panel"
        style={{
          padding: '24px 28px',
          borderRadius: '28px',
          border: `2px solid ${activeWorld.color}`,
          boxShadow: `0 10px 30px rgba(0,0,0,0.5), 0 0 25px ${activeWorld.glowColor}`,
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden',
          background: `radial-gradient(circle at 90% 10%, ${activeWorld.glowColor}, rgba(15, 23, 42, 0.95))`
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              color: activeWorld.color,
              fontSize: '0.8rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              marginBottom: '6px'
            }}>
              <span>WORLD {activeWorld.number}</span>
              <span>•</span>
              <span>{activeWorld.tagline}</span>
            </div>

            <h2 style={{ fontSize: '2rem', color: '#ffffff', marginBottom: '8px' }}>
              {activeWorld.title}
            </h2>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '560px' }}>
              {activeWorld.mascotMessage}
            </p>
          </div>

          {/* World Progress Gauge */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid var(--border-glass)',
            borderRadius: '20px',
            padding: '16px 20px',
            textAlign: 'center',
            minWidth: '160px'
          }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700 }}>WORLD PROGRESS</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: activeWorld.color, fontWeight: 800 }}>
              {progressPercent}%
            </div>
            <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
              {completedInWorld} / {activeWorld.levels.length} Labs Done
            </div>
          </div>
        </div>
      </div>

      {/* Level Nodes Grid / Map Path */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        position: 'relative'
      }}>
        {activeWorld.levels.map((lvl, index) => {
          const isCompleted = !!gameState.completedLevels[lvl.id];
          const isUnlocked = gameState.unlockedLevels.includes(lvl.id);
          const starsEarned = gameState.completedLevels[lvl.id]?.stars || 0;

          return (
            <div
              key={lvl.id}
              onClick={() => handleLevelClick(lvl)}
              className={`glass-panel map-node ${!isUnlocked ? 'locked' : ''}`}
              style={{
                padding: '24px 20px',
                borderRadius: '24px',
                border: isCompleted 
                  ? '2px solid #10b981' 
                  : isUnlocked 
                  ? `2px solid ${activeWorld.color}` 
                  : '1.5px solid rgba(255, 255, 255, 0.08)',
                background: isUnlocked 
                  ? 'rgba(15, 23, 42, 0.85)' 
                  : 'rgba(10, 15, 29, 0.5)',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                boxShadow: isUnlocked && !isCompleted ? `0 0 25px ${activeWorld.glowColor}` : 'none',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '220px',
                filter: !isUnlocked ? 'grayscale(0.8) opacity(0.6)' : 'none'
              }}
            >
              {/* Top Row: Level Number & Status Icon */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{
                  fontFamily: 'var(--font-game)',
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  color: isUnlocked ? activeWorld.color : 'var(--text-muted)',
                  background: 'rgba(0, 0, 0, 0.4)',
                  padding: '4px 10px',
                  borderRadius: '12px'
                }}>
                  LAB 0{lvl.number}
                </span>

                {isCompleted ? (
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    color: '#ffd700',
                    background: 'rgba(255, 215, 0, 0.15)',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    <Star size={14} fill="#ffd700" color="#ffd700" />
                    <span>{starsEarned}/3</span>
                  </div>
                ) : isUnlocked ? (
                  <span style={{
                    color: activeWorld.color,
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    animation: 'pulseGlow 2s infinite',
                    padding: '2px 8px',
                    borderRadius: '10px',
                    background: `${activeWorld.color}22`
                  }}>
                    READY ⭐
                  </span>
                ) : (
                  <Lock size={18} color="#64748b" />
                )}
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 style={{
                  fontSize: '1.2rem',
                  color: '#ffffff',
                  marginBottom: '4px',
                  lineHeight: 1.25
                }}>
                  {lvl.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '14px' }}>
                  {lvl.subtitle}
                </p>
              </div>

              {/* Bottom Action / Rewards */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '12px',
                borderTop: '1px solid var(--border-glass)',
                marginTop: 'auto'
              }}>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', fontWeight: 700 }}>
                  <span style={{ color: 'var(--neon-cyan)' }}>+{lvl.xpReward} XP</span>
                  <span style={{ color: '#ffd700' }}>🪙 +{lvl.coinReward}</span>
                </div>

                <div style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: isUnlocked ? (isCompleted ? '#10b981' : activeWorld.color) : '#334155',
                  color: '#000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isUnlocked ? '0 4px 10px rgba(0,0,0,0.3)' : 'none'
                }}>
                  {isUnlocked ? <Play size={16} fill="#000000" /> : <Lock size={14} color="#94a3b8" />}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Demo helper: Unlock all levels cheat button */}
      <div style={{ marginTop: '40px', textAlign: 'center' }}>
        <button
          onClick={unlockAllLevels}
          className="btn-game-secondary"
          style={{ fontSize: '0.85rem', color: 'var(--text-muted)', padding: '6px 16px' }}
        >
          <span>⚡ Unlock All Worlds & Labs (Demo / Teacher Cheat)</span>
        </button>
      </div>

    </div>
  );
};
