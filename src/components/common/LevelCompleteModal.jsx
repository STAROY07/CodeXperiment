import React from 'react';
import { useGame } from '../../context/GameContext';
import { BADGES, WORLDS } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { Trophy, Star, Sparkles, Coins, Zap, ArrowRight, RotateCcw } from 'lucide-react';

export const LevelCompleteModal = ({ onNextLevel, onReplay, onBackToMap }) => {
  const { modalPayload, closeModal } = useGame();

  if (!modalPayload) return null;

  const {
    levelTitle,
    stars = 3,
    xpEarned = 100,
    coinsEarned = 40,
    nextLevelId,
    leveledUp,
    newLevel,
    badgeUnlocked
  } = modalPayload;

  const badgeMeta = badgeUnlocked ? BADGES.find(b => b.id === badgeUnlocked) : null;

  return (
    <div className="modal-overlay">
      <div 
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '480px',
          background: 'linear-gradient(180deg, #0f172a, #090d1a)',
          border: '2px solid rgba(0, 210, 255, 0.5)',
          borderRadius: '28px',
          padding: '32px 24px',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 210, 255, 0.3)',
          position: 'relative',
          animation: 'float 6s ease-in-out infinite'
        }}
      >
        {/* Top Trophy/Icon */}
        <div style={{
          width: '76px',
          height: '76px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ffd700, #ff8c42)',
          margin: '-60px auto 16px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 30px rgba(255, 215, 0, 0.6), 0 10px 20px rgba(0,0,0,0.5)',
          border: '4px solid #ffffff',
          fontSize: '36px'
        }}>
          🏆
        </div>

        <h2 style={{
          fontFamily: 'var(--font-game)',
          fontSize: '1.9rem',
          color: '#ffffff',
          marginBottom: '4px',
          textShadow: '0 0 15px rgba(0, 210, 255, 0.5)'
        }}>
          EXPERIMENT SUCCESSFUL!
        </h2>

        <p style={{
          fontSize: '1rem',
          color: 'var(--neon-cyan)',
          fontWeight: 600,
          marginBottom: '20px'
        }}>
          {levelTitle}
        </p>

        {/* Stars Showcase */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '12px',
          marginBottom: '24px'
        }}>
          {[1, 2, 3].map((starNum) => {
            const isFilled = starNum <= stars;
            return (
              <div 
                key={starNum}
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: isFilled ? 'rgba(255, 215, 0, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  border: isFilled ? '2px solid #ffd700' : '1px solid var(--border-glass)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isFilled ? '0 0 20px rgba(255, 215, 0, 0.4)' : 'none',
                  transform: isFilled ? 'scale(1.1)' : 'scale(0.95)',
                  transition: 'transform 0.3s ease'
                }}
              >
                <Star 
                  size={30} 
                  color={isFilled ? '#ffd700' : '#475569'} 
                  fill={isFilled ? '#ffd700' : 'transparent'} 
                />
              </div>
            );
          })}
        </div>

        {/* Reward Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '12px',
          marginBottom: '20px'
        }}>
          <div style={{
            background: 'rgba(0, 210, 255, 0.1)',
            border: '1px solid rgba(0, 210, 255, 0.3)',
            padding: '12px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}>
            <Zap size={22} color="#00d2ff" />
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>XP GAINED</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.2rem', color: '#00d2ff', fontWeight: 800 }}>
                +{xpEarned} XP
              </div>
            </div>
          </div>

          <div style={{
            background: 'rgba(255, 215, 0, 0.1)',
            border: '1px solid rgba(255, 215, 0, 0.3)',
            padding: '12px',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}>
            <Coins size={22} color="#ffd700" />
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>COINS REWARD</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.2rem', color: '#ffd700', fontWeight: 800 }}>
                +{coinsEarned}
              </div>
            </div>
          </div>
        </div>

        {/* Level Up Announcement */}
        {leveledUp && (
          <div style={{
            background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.2), rgba(0, 210, 255, 0.2))',
            border: '1.5px solid #a855f7',
            padding: '10px 16px',
            borderRadius: '16px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}>
            <Sparkles size={20} color="#a855f7" />
            <span style={{ fontFamily: 'var(--font-game)', fontSize: '1.05rem', color: '#f8fafc', fontWeight: 800 }}>
              🎉 LEVEL UP! YOU ARE NOW LEVEL {newLevel}!
            </span>
          </div>
        )}

        {/* Badge Unlocked Notification */}
        {badgeMeta && (
          <div style={{
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1.5px solid #10b981',
            padding: '12px 16px',
            borderRadius: '16px',
            marginBottom: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textAlign: 'left'
          }}>
            <div style={{ fontSize: '28px' }}>🏅</div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 800 }}>NEW BADGE UNLOCKED!</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1rem', color: '#ffffff', fontWeight: 700 }}>
                {badgeMeta.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {badgeMeta.description}
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {nextLevelId ? (
            <button
              onClick={() => {
                closeModal();
                onNextLevel(nextLevelId);
              }}
              className="btn-game-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>NEXT EXPERIMENT 🚀</span>
              <ArrowRight size={18} />
            </button>
          ) : (
            <button
              onClick={() => {
                closeModal();
                onBackToMap();
              }}
              className="btn-game-green"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>WORLD COMPLETED! RETURN TO MAP 🗺️</span>
            </button>
          )}

          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => {
                closeModal();
                onReplay();
              }}
              className="btn-game-secondary"
              style={{ flex: 1, justifyContent: 'center', fontSize: '0.9rem' }}
            >
              <RotateCcw size={16} />
              <span>Replay</span>
            </button>

            <button
              onClick={() => {
                closeModal();
                onBackToMap();
              }}
              className="btn-game-secondary"
              style={{ flex: 1, justifyContent: 'center', fontSize: '0.9rem' }}
            >
              <span>Map Hub</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
