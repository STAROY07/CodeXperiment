import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { BADGES } from '../../data/gameData';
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
  Edit2
} from 'lucide-react';

export const StudentProfile = ({ onBackToMap }) => {
  const { gameState, updateProfile, resetProgress } = useGame();
  
  const [nameInput, setNameInput] = useState(gameState.playerName);
  const [isEditing, setIsEditing] = useState(false);

  const avatars = ['🤖', '🚀', '🧪', '👾', '⭐', '⚡', '🐱‍💻', '🧙‍♂️', '🎨', '🛸'];

  const handleAvatarSelect = (emoji) => {
    updateProfile(null, emoji);
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      updateProfile(nameInput.trim(), null);
      setIsEditing(false);
    }
  };

  const completedLevelCount = Object.keys(gameState.completedLevels).length;

  return (
    <div className="game-container" style={{ maxWidth: '1000px', paddingBottom: '80px' }}>
      
      {/* Top Banner Profile Card */}
      <div 
        className="glass-panel-dark" 
        style={{
          padding: '32px 28px',
          borderRadius: '28px',
          border: '2px solid rgba(168, 85, 247, 0.45)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.4), 0 0 30px rgba(168, 85, 247, 0.25)',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '24px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          
          {/* Avatar Orb */}
          <div style={{
            width: '88px',
            height: '88px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #A855F7, #00D2FF)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '44px',
            boxShadow: '0 0 25px rgba(168, 85, 247, 0.6)',
            border: '3px solid #FFFFFF',
            flexShrink: 0
          }}>
            {gameState.avatar}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isEditing ? (
                <div style={{ display: 'flex', gap: '6px' }}>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    style={{
                      background: 'rgba(0,0,0,0.5)',
                      border: '1.5px solid #00D2FF',
                      borderRadius: '8px',
                      padding: '4px 10px',
                      color: '#FFFFFF',
                      fontFamily: 'var(--font-game)',
                      fontSize: '1.25rem',
                      outline: 'none'
                    }}
                  />
                  <button onClick={handleSaveName} className="btn-game-primary" style={{ padding: '4px 12px', fontSize: '0.85rem' }}>
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <h2 style={{ fontSize: '1.8rem', color: '#FFFFFF' }}>{gameState.playerName}</h2>
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{ background: 'transparent', border: 'none', color: '#94A3B8', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                  >
                    <Edit2 size={16} />
                  </button>
                </>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
              <span style={{
                background: 'linear-gradient(90deg, #00D2FF, #A855F7)',
                color: '#000000',
                padding: '2px 10px',
                borderRadius: '12px',
                fontWeight: 800,
                fontSize: '0.75rem'
              }}>
                {gameState.rank}
              </span>
              <span style={{ color: '#CBD5E1', fontSize: '0.85rem' }}>
                Level {gameState.level}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '10px 16px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>TOTAL STARS</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.3rem', color: '#FFD700', fontWeight: 800 }}>
              ⭐ {gameState.stars}
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '10px 16px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>COINS BANK</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.3rem', color: '#FFD700', fontWeight: 800 }}>
              🪙 {gameState.coins}
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.45)', padding: '10px 16px', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', minWidth: '100px' }}>
            <div style={{ fontSize: '0.72rem', color: '#94A3B8' }}>LABS DONE</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.3rem', color: '#10B981', fontWeight: 800 }}>
              🧪 {completedLevelCount}
            </div>
          </div>
        </div>

      </div>

      {/* Avatar Picker Section */}
      <div className="glass-panel-dark" style={{ padding: '20px 24px', borderRadius: '20px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '12px' }}>
          Select Your Explorer Avatar
        </h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {avatars.map((emoji, idx) => (
            <button
              key={idx}
              onClick={() => handleAvatarSelect(emoji)}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: gameState.avatar === emoji ? 'rgba(0, 210, 255, 0.25)' : 'rgba(255, 255, 255, 0.06)',
                border: gameState.avatar === emoji ? '2px solid #00D2FF' : '1px solid rgba(255, 255, 255, 0.1)',
                fontSize: '24px',
                cursor: 'pointer',
                transition: 'transform 0.15s'
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>

      {/* Badges Showcase Wall */}
      <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '6px' }}>
          🎖️ Science & Coding Badges Wall
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#94A3B8', marginBottom: '20px' }}>
          Unlock badges by completing boss challenges across all worlds!
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '16px' }}>
          {BADGES.map((badge) => {
            const isUnlocked = gameState.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className="glass-panel-dark badge-slot"
                style={{
                  padding: '18px',
                  borderRadius: '18px',
                  border: isUnlocked ? `2px solid ${badge.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isUnlocked ? 'rgba(15, 23, 42, 0.85)' : 'rgba(10, 15, 30, 0.4)',
                  textAlign: 'center',
                  filter: isUnlocked ? 'none' : 'grayscale(1) opacity(0.4)'
                }}
              >
                <div style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '50%',
                  background: isUnlocked ? badge.color : '#334155',
                  color: '#000000',
                  margin: '0 auto 10px auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                  boxShadow: isUnlocked ? `0 0 20px ${badge.color}66` : 'none'
                }}>
                  {isUnlocked ? '🏅' : '🔒'}
                </div>

                <h4 style={{ fontSize: '1rem', color: '#FFFFFF', marginBottom: '4px' }}>
                  {badge.name}
                </h4>
                <p style={{ fontSize: '0.78rem', color: '#94A3B8', lineHeight: 1.3 }}>
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Saved Web Projects */}
      <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '24px', marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.3rem', color: '#FFFFFF', marginBottom: '14px' }}>
          🚀 Saved Web Projects ({gameState.createdProjects.length})
        </h3>

        {gameState.createdProjects.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#94A3B8', fontSize: '0.9rem' }}>
            No saved custom projects yet. Visit World 5 (Web Builder) or the Code Lab Sandbox to create your own!
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '14px' }}>
            {gameState.createdProjects.map((proj) => (
              <div key={proj.id} style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '16px', borderRadius: '16px' }}>
                <h4 style={{ color: '#00D2FF', fontSize: '1rem', marginBottom: '4px' }}>{proj.title}</h4>
                <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Created on {proj.date}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reset Section */}
      <div style={{ textAlign: 'center', paddingTop: '10px' }}>
        <button
          onClick={() => {
            if (confirm('Are you sure you want to reset all game progress?')) {
              resetProgress();
            }
          }}
          className="btn-game-secondary"
          style={{ fontSize: '0.85rem', color: '#FF3366', borderColor: 'rgba(255, 51, 102, 0.3)' }}
        >
          <RotateCcw size={16} />
          <span>Reset My Progress</span>
        </button>
      </div>

    </div>
  );
};
