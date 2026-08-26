import React from 'react';
import { useGame } from '../../context/GameContext';
import { WORLDS } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { 
  ArrowLeft, 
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
  Shield,
  HelpCircle
} from 'lucide-react';

export const WorldDetail = ({ worldId, onBackToMap, onSelectLevel }) => {
  const { gameState } = useGame();

  const world = WORLDS.find(w => w.id === worldId) || WORLDS[0];

  const getWorldIcon = (iconName, color) => {
    switch (iconName) {
      case 'Atom': return <Atom size={32} color={color} />;
      case 'Palette': return <Palette size={32} color={color} />;
      case 'Zap': return <Zap size={32} color={color} />;
      case 'Bug': return <Bug size={32} color={color} />;
      case 'Layout': return <Layout size={32} color={color} />;
      case 'Crown': return <Crown size={32} color={color} />;
      default: return <Sparkles size={32} color={color} />;
    }
  };

  const completedCount = world.levels.filter(l => gameState.completedLevels[l.id]).length;
  const totalLevels = world.levels.length;
  const progressPercent = Math.round((completedCount / totalLevels) * 100);

  const handleLevelClick = (level) => {
    const isUnlocked = gameState.unlockedLevels.includes(level.id);
    if (!isUnlocked) {
      soundFx.playError();
      return;
    }
    soundFx.playClick();
    onSelectLevel(level.id);
  };

  return (
    <div className="page-container">
      
      {/* Top Back Navigation Bar */}
      <div style={{ marginBottom: '28px' }}>
        <button
          onClick={() => {
            soundFx.playClick();
            onBackToMap();
          }}
          className="btn-game-secondary"
          style={{ padding: '10px 20px', fontSize: '0.95rem' }}
        >
          <ArrowLeft size={18} />
          <span>Back to Game Map</span>
        </button>
      </div>

      {/* World Hero Banner */}
      <div 
        className="glass-panel-dark"
        style={{
          padding: '36px 32px',
          borderRadius: '32px',
          border: `2px solid ${world.color}`,
          boxShadow: `0 20px 50px rgba(0,0,0,0.4), 0 0 30px ${world.glowColor}`,
          marginBottom: '40px',
          background: `radial-gradient(circle at 90% 10%, ${world.glowColor}, rgba(15, 23, 42, 0.98))`,
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
          
          <div style={{ maxWidth: '680px' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: world.color,
              fontSize: '0.85rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              marginBottom: '10px'
            }}>
              <span>WORLD 0{world.number}</span>
              <span>•</span>
              <span>{world.tagline}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '12px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '20px',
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

              <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', color: '#FFFFFF', lineHeight: 1.1 }}>
                {world.title}
              </h1>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.6 }}>
              {world.mascotMessage}
            </p>
          </div>

          {/* World Progress Summary Gauge */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.55)',
            border: `1.5px solid ${world.color}55`,
            borderRadius: '24px',
            padding: '24px 28px',
            textAlign: 'center',
            minWidth: '180px'
          }}>
            <div style={{ fontSize: '0.78rem', color: '#94A3B8', fontWeight: 800, textTransform: 'uppercase' }}>
              WORLD PROGRESS
            </div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '2.4rem', color: world.color, fontWeight: 900, margin: '4px 0' }}>
              {progressPercent}%
            </div>
            <div style={{ fontSize: '0.85rem', color: '#F8FAFC', fontWeight: 600 }}>
              {completedCount} / {totalLevels} Labs Done
            </div>
          </div>

        </div>
      </div>

      {/* 4 Large Spacious Lab Cards Grid */}
      <div style={{ textAlign: 'left', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.6rem', color: '#0F172A', fontWeight: 800 }}>
          Available Experiments & Labs
        </h2>
        <p style={{ color: '#64748B', fontSize: '0.95rem' }}>
          Complete each lab in order to unlock boss challenges and earn certifications.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
        gap: '24px',
        marginBottom: '40px'
      }}>
        {world.levels.map((lvl) => {
          const isCompleted = !!gameState.completedLevels[lvl.id];
          const isUnlocked = gameState.unlockedLevels.includes(lvl.id);
          const starsEarned = gameState.completedLevels[lvl.id]?.stars || 0;
          const isBoss = lvl.isBoss;

          return (
            <div
              key={lvl.id}
              onClick={() => handleLevelClick(lvl)}
              className="map-node"
              style={{
                background: isUnlocked ? 'var(--bg-card-dark)' : 'rgba(10, 15, 29, 0.6)',
                border: isCompleted 
                  ? '2px solid #10B981' 
                  : isUnlocked 
                  ? `2px solid ${world.color}` 
                  : '1.5px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '28px',
                padding: '28px 24px',
                boxShadow: isUnlocked && !isCompleted ? `0 12px 35px rgba(0,0,0,0.35), 0 0 25px ${world.glowColor}` : '0 6px 20px rgba(0,0,0,0.2)',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
                opacity: isUnlocked ? 1 : 0.55
              }}
            >
              {/* Lab Header Row */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                  <span style={{
                    fontFamily: 'var(--font-game)',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    color: isUnlocked ? (isBoss ? '#FFD700' : world.color) : '#64748B',
                    background: 'rgba(0, 0, 0, 0.45)',
                    padding: '4px 12px',
                    borderRadius: '12px'
                  }}>
                    {isBoss ? '👑 BOSS LAB 04' : `LAB 0${lvl.number}`}
                  </span>

                  {isCompleted ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#FFD700',
                      background: 'rgba(255, 215, 0, 0.18)',
                      border: '1px solid #FFD700',
                      padding: '4px 10px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: 800
                    }}>
                      <Star size={15} fill="#FFD700" color="#FFD700" />
                      <span>{starsEarned}/3 STARS</span>
                    </div>
                  ) : isUnlocked ? (
                    <span style={{
                      color: world.color,
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      padding: '4px 10px',
                      borderRadius: '10px',
                      background: `${world.color}22`,
                      border: `1px solid ${world.color}55`
                    }}>
                      READY TO PLAY ⭐
                    </span>
                  ) : (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      color: '#94A3B8',
                      fontSize: '0.8rem'
                    }}>
                      <Lock size={15} />
                      <span>Locked</span>
                    </div>
                  )}
                </div>

                <h3 style={{
                  fontSize: '1.35rem',
                  color: '#FFFFFF',
                  marginBottom: '6px',
                  lineHeight: 1.25
                }}>
                  {lvl.title}
                </h3>

                <p style={{
                  fontSize: '0.92rem',
                  color: '#94A3B8',
                  lineHeight: 1.5,
                  marginBottom: '20px'
                }}>
                  {lvl.subtitle}
                </p>
              </div>

              {/* Lab Footer Row */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <div style={{ display: 'flex', gap: '10px', fontSize: '0.85rem', fontWeight: 800 }}>
                  <span style={{ color: 'var(--neon-cyan)' }}>+{lvl.xpReward} XP</span>
                  <span style={{ color: '#FFD700' }}>🪙 +{lvl.coinReward}</span>
                </div>

                <button
                  style={{
                    background: isUnlocked ? (isCompleted ? '#10B981' : world.color) : 'rgba(255,255,255,0.08)',
                    color: isUnlocked ? '#000000' : '#94A3B8',
                    fontFamily: 'var(--font-game)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    padding: '8px 18px',
                    borderRadius: '50px',
                    border: 'none',
                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  {isUnlocked ? (
                    <>
                      <span>{isCompleted ? 'REPLAY' : 'START LAB'}</span>
                      <Play size={14} fill="#000000" />
                    </>
                  ) : (
                    <>
                      <span>LOCKED</span>
                      <Lock size={13} />
                    </>
                  )}
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
