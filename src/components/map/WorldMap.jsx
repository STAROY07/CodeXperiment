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
      case 'Atom': return <Atom size={22} color={color} />;
      case 'Palette': return <Palette size={22} color={color} />;
      case 'Zap': return <Zap size={22} color={color} />;
      case 'Bug': return <Bug size={22} color={color} />;
      case 'Layout': return <Layout size={22} color={color} />;
      case 'Crown': return <Crown size={22} color={color} />;
      default: return <Sparkles size={22} color={color} />;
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
        WebkitOverflowScrolling: 'touch',
        padding: '6px 4px 16px 4px',
        marginBottom: '12px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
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
                background: isSelected ? `linear-gradient(135deg, #0F172A, #080C1A)` : '#FFFFFF',
                border: isSelected ? `2px solid ${world.color}` : '1.5px solid #E2E8F0',
                borderRadius: '20px',
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                cursor: 'pointer',
                color: isSelected ? '#FFFFFF' : '#0F172A',
                boxShadow: isSelected ? `0 8px 20px rgba(0,0,0,0.3), 0 0 15px ${world.glowColor}` : '0 2px 6px rgba(0,0,0,0.04)',
                transition: 'all 0.2s ease',
                minHeight: '48px'
              }}
            >
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '10px',
                background: isSelected ? world.color : `${world.color}18`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {getWorldIcon(world.icon, isSelected ? '#000000' : world.color)}
              </div>

              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '0.7rem', color: isSelected ? world.color : '#64748B', fontWeight: 800 }}>
                  WORLD {world.number}
                </div>
                <div style={{ fontFamily: 'var(--font-game)', fontSize: '0.92rem', fontWeight: 700 }}>
                  {world.title}
                </div>
              </div>

              {allCompletedInWorld && (
                <CheckCircle2 size={16} color="#10B981" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active World Banner */}
      <div 
        className="glass-panel-dark"
        style={{
          padding: '24px',
          borderRadius: '26px',
          border: `2px solid ${activeWorld.color}`,
          boxShadow: `0 12px 35px rgba(0,0,0,0.35), 0 0 25px ${activeWorld.glowColor}`,
          marginBottom: '28px',
          position: 'relative',
          overflow: 'hidden',
          background: `radial-gradient(circle at 90% 10%, ${activeWorld.glowColor}, rgba(15, 23, 42, 0.96))`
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

            <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', color: '#FFFFFF', marginBottom: '8px' }}>
              {activeWorld.title}
            </h2>

            <p style={{ fontSize: '0.92rem', color: '#94A3B8', maxWidth: '560px', lineHeight: 1.5 }}>
              {activeWorld.mascotMessage}
            </p>
          </div>

          {/* World Progress Gauge */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.45)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '20px',
            padding: '14px 20px',
            textAlign: 'center',
            minWidth: '140px'
          }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 700 }}>WORLD PROGRESS</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: activeWorld.color, fontWeight: 800 }}>
              {progressPercent}%
            </div>
            <div style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>
              {completedInWorld} / {activeWorld.levels.length} Labs Done
            </div>
          </div>
        </div>
      </div>

      {/* Level Nodes Grid / Map Path */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
        gap: '18px',
        position: 'relative'
      }}>
        {activeWorld.levels.map((lvl) => {
          const isCompleted = !!gameState.completedLevels[lvl.id];
          const isUnlocked = gameState.unlockedLevels.includes(lvl.id);
          const starsEarned = gameState.completedLevels[lvl.id]?.stars || 0;

          return (
            <div
              key={lvl.id}
              onClick={() => handleLevelClick(lvl)}
              className={`glass-panel-dark map-node ${!isUnlocked ? 'locked' : ''}`}
              style={{
                padding: '20px',
                borderRadius: '22px',
                border: isCompleted 
                  ? '2px solid #10B981' 
                  : isUnlocked 
                  ? `2px solid ${activeWorld.color}` 
                  : '1.5px solid rgba(255, 255, 255, 0.08)',
                background: isUnlocked 
                  ? 'rgba(15, 23, 42, 0.9)' 
                  : 'rgba(10, 15, 29, 0.55)',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                boxShadow: isUnlocked && !isCompleted ? `0 0 25px ${activeWorld.glowColor}` : '0 6px 18px rgba(0,0,0,0.2)',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '200px',
                filter: !isUnlocked ? 'grayscale(0.8) opacity(0.6)' : 'none'
              }}
            >
              {/* Top Row: Level Number & Status Icon */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{
                  fontFamily: 'var(--font-game)',
                  fontSize: '0.82rem',
                  fontWeight: 800,
                  color: isUnlocked ? activeWorld.color : '#64748B',
                  background: 'rgba(0, 0, 0, 0.45)',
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
                    color: '#FFD700',
                    background: 'rgba(255, 215, 0, 0.15)',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 'bold'
                  }}>
                    <Star size={14} fill="#FFD700" color="#FFD700" />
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
                  <Lock size={18} color="#64748B" />
                )}
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 style={{
                  fontSize: '1.15rem',
                  color: '#FFFFFF',
                  marginBottom: '4px',
                  lineHeight: 1.25
                }}>
                  {lvl.title}
                </h3>
                <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '14px' }}>
                  {lvl.subtitle}
                </p>
              </div>

              {/* Bottom Action / Rewards */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                marginTop: 'auto'
              }}>
                <div style={{ display: 'flex', gap: '8px', fontSize: '0.75rem', fontWeight: 700 }}>
                  <span style={{ color: 'var(--neon-cyan)' }}>+{lvl.xpReward} XP</span>
                  <span style={{ color: '#FFD700' }}>🪙 +{lvl.coinReward}</span>
                </div>

                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: isUnlocked ? (isCompleted ? '#10B981' : activeWorld.color) : '#334155',
                  color: '#000000',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isUnlocked ? '0 4px 10px rgba(0,0,0,0.3)' : 'none'
                }}>
                  {isUnlocked ? <Play size={15} fill="#000000" /> : <Lock size={13} color="#94A3B8" />}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Demo helper: Unlock all levels cheat button */}
      <div style={{ marginTop: '36px', textAlign: 'center' }}>
        <button
          onClick={unlockAllLevels}
          className="btn-game-secondary"
          style={{ fontSize: '0.82rem', color: '#64748B', padding: '6px 14px' }}
        >
          <span>⚡ Unlock All Worlds & Labs (Demo / Teacher Cheat)</span>
        </button>
      </div>

    </div>
  );
};
