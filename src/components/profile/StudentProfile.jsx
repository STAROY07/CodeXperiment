import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { BADGES, WORLDS } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { 
  User, 
  Sparkles, 
  Coins, 
  Flame, 
  Trophy, 
  Code2, 
  RotateCcw, 
  Star, 
  CheckCircle2, 
  Layers,
  Edit2,
  ArrowRight,
  Award,
  Atom,
  Palette,
  Zap,
  Bug,
  Layout,
  Crown
} from 'lucide-react';

export const StudentProfile = ({ onBackToMap, onOpenWorld, onOpenAchievements }) => {
  const { gameState, updateProfile } = useGame();
  
  const [nameInput, setNameInput] = useState(gameState.playerName);
  const [isEditing, setIsEditing] = useState(false);

  const avatars = ['🤖', '🚀', '🧪', '👾', '⭐', '⚡', '🐱‍💻', '🧙‍♂️', '🎨', '🛸'];

  const handleAvatarSelect = (emoji) => {
    soundFx.playClick();
    updateProfile(null, emoji);
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      soundFx.playCoin();
      updateProfile(nameInput.trim(), null);
      setIsEditing(false);
    }
  };

  const completedLevelCount = Object.keys(gameState.completedLevels).length;

  const getWorldIcon = (iconName, color) => {
    switch (iconName) {
      case 'Atom': return <Atom size={20} color={color} />;
      case 'Palette': return <Palette size={20} color={color} />;
      case 'Zap': return <Zap size={20} color={color} />;
      case 'Bug': return <Bug size={20} color={color} />;
      case 'Layout': return <Layout size={20} color={color} />;
      case 'Crown': return <Crown size={20} color={color} />;
      default: return <Sparkles size={20} color={color} />;
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '1000px' }}>
      
      {/* Top Banner Profile Card */}
      <div 
        className="glass-panel-dark" 
        style={{
          padding: '36px 32px',
          borderRadius: '32px',
          border: '2px solid rgba(168, 85, 247, 0.45)',
          boxShadow: '0 16px 45px rgba(0,0,0,0.45), 0 0 30px rgba(168, 85, 247, 0.25)',
          marginBottom: '36px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '22px', flexWrap: 'wrap' }}>
          
          {/* Avatar Orb */}
          <div style={{
            width: '96px',
            height: '96px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #A855F7, #00D2FF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '48px',
            boxShadow: '0 0 25px rgba(168, 85, 247, 0.6)',
            border: '3px solid #FFFFFF',
            flexShrink: 0
          }}>
            {gameState.avatar}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isEditing ? (
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      border: '1.5px solid #00D2FF',
                      borderRadius: '10px',
                      padding: '6px 12px',
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-game)',
                      fontSize: '1.3rem',
                      outline: 'none'
                    }}
                  />
                  <button onClick={handleSaveName} className="btn-game-primary" style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <h1 style={{ fontSize: '2rem', color: '#FFFFFF', lineHeight: 1.1 }}>{gameState.playerName}</h1>
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                    title="Edit Name"
                  >
                    <Edit2 size={16} />
                  </button>
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '6px' }}>
              <span style={{
                background: 'linear-gradient(90deg, #00D2FF, #A855F7)',
                color: '#000000',
                padding: '3px 12px',
                borderRadius: '14px',
                fontWeight: 800,
                fontSize: '0.78rem'
              }}>
                {gameState.rank}
              </span>
              <span style={{ color: '#CBD5E1', fontSize: '0.9rem', fontWeight: 600 }}>
                Level {gameState.level} Explorer
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '12px 18px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>TOTAL STARS</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#FFD700', fontWeight: 900, marginTop: '2px' }}>
              ⭐ {gameState.stars}
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '12px 18px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>COINS BANK</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#FFD700', fontWeight: 900, marginTop: '2px' }}>
              🪙 {gameState.coins}
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '12px 18px', borderRadius: '18px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 700 }}>LABS DONE</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#10B981', fontWeight: 900, marginTop: '2px' }}>
              🧪 {completedLevelCount}
            </div>
          </div>
        </div>

      </div>

      {/* Avatar Picker Section */}
      <div className="card-cream" style={{ marginBottom: '36px' }}>
        <h3 style={{ fontSize: '1.2rem', color: '#0F172A', marginBottom: '14px' }}>
          Choose Your Explorer Avatar
        </h3>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {avatars.map((emoji, idx) => (
            <button
              key={idx}
              onClick={() => handleAvatarSelect(emoji)}
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                background: gameState.avatar === emoji ? 'rgba(0, 210, 255, 0.15)' : '#F8FAFC',
                border: gameState.avatar === emoji ? '2.5px solid #00D2FF' : '1.5px solid #E2E8F0',
                fontSize: '26px',
                cursor: 'pointer',
                transition: 'transform 0.15s',
                transform: gameState.avatar === emoji ? 'scale(1.1)' : 'scale(1)'
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Section 2: 6 World Progress Breakdown */}
      <div className="card-cream" style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>
              World Curriculum Progression
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
              Your completion status across all 6 core science & coding modules.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {WORLDS.map((world) => {
            const completedInWorld = world.levels.filter(l => gameState.completedLevels[l.id]).length;
            const totalInWorld = world.levels.length;
            const percent = Math.round((completedInWorld / totalInWorld) * 100);

            return (
              <div
                key={world.id}
                onClick={() => {
                  soundFx.playClick();
                  if (onOpenWorld) onOpenWorld(world.id);
                }}
                style={{
                  padding: '16px 20px',
                  borderRadius: '18px',
                  background: '#F8FAFC',
                  border: '1.5px solid #E2E8F0',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: `${world.color}18`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {getWorldIcon(world.icon, world.color)}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: world.color, fontWeight: 800, textTransform: 'uppercase' }}>
                        WORLD 0{world.number}
                      </div>
                      <h4 style={{ fontSize: '1.1rem', color: '#0F172A' }}>
                        {world.title}
                      </h4>
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: world.color }}>
                      {completedInWorld} / {totalInWorld} Labs ({percent}%)
                    </span>
                  </div>
                </div>

                <div style={{ height: '8px', background: '#E2E8F0', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    height: '100%',
                    width: `${percent}%`,
                    background: world.color,
                    transition: 'width 0.4s ease'
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: Recent Badges & Achievements */}
      <div className="card-cream" style={{ marginBottom: '36px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px', flexWrap: 'wrap', gap: '10px' }}>
          <div>
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>
              Badges Wall ({gameState.unlockedBadges.length} / {BADGES.length})
            </h2>
            <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
              Special certifications earned through boss level mastery.
            </p>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              if (onOpenAchievements) onOpenAchievements();
            }}
            className="btn-game-secondary"
            style={{ fontSize: '0.85rem', padding: '8px 16px' }}
          >
            <span>View All Badges ➔</span>
          </button>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
          gap: '16px'
        }}>
          {BADGES.map((badge) => {
            const isUnlocked = gameState.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                style={{
                  padding: '16px',
                  borderRadius: '16px',
                  background: isUnlocked ? '#F0FDF4' : '#F8FAFC',
                  border: isUnlocked ? '1.5px solid #10B981' : '1px solid #E2E8F0',
                  textAlign: 'center',
                  opacity: isUnlocked ? 1 : 0.5
                }}
              >
                <div style={{ fontSize: '32px', marginBottom: '6px' }}>
                  {isUnlocked ? '🏅' : '🔒'}
                </div>
                <h4 style={{ fontSize: '1rem', color: '#0F172A', marginBottom: '2px' }}>
                  {badge.name}
                </h4>
                <div style={{ fontSize: '0.75rem', color: isUnlocked ? '#059669' : '#64748B', fontWeight: 700 }}>
                  {isUnlocked ? 'UNLOCKED ✨' : 'LOCKED'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
