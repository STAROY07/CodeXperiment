import React from 'react';
import { useGame } from '../../context/GameContext';
import { BADGES } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { Award, Lock, CheckCircle2, Star, Sparkles, Trophy, ArrowLeft } from 'lucide-react';

export const AchievementsPage = ({ onBackToMap }) => {
  const { gameState } = useGame();

  const totalBadges = BADGES.length;
  const unlockedCount = gameState.unlockedBadges.length;
  const progressPercent = Math.round((unlockedCount / totalBadges) * 100);

  return (
    <div className="page-container">
      
      {/* Top Back & Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFD700, #FF6B35)',
          margin: '0 auto 12px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          boxShadow: '0 0 25px rgba(255, 215, 0, 0.4)'
        }}>
          🏆
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#0F172A', marginBottom: '8px', fontWeight: 900 }}>
          ACHIEVEMENTS & BADGES
        </h1>
        <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
          Defeat boss challenges across the 6 cyber-worlds to claim prestigious coder certifications.
        </p>

        {/* Global Badge Meter */}
        <div style={{
          maxWidth: '480px',
          margin: '24px auto 0 auto',
          background: '#FFFFFF',
          padding: '16px 24px',
          borderRadius: '20px',
          border: '1.5px solid rgba(15, 23, 42, 0.08)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', color: '#0F172A' }}>
            <span>BADGES UNLOCKED</span>
            <span style={{ color: '#0284C7' }}>{unlockedCount} / {totalBadges} ({progressPercent}%)</span>
          </div>
          <div style={{ height: '8px', background: '#E2E8F0', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #00D2FF, #8B5CF6)',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: '24px',
        marginBottom: '48px'
      }}>
        {BADGES.map((badge) => {
          const isUnlocked = gameState.unlockedBadges.includes(badge.id);

          return (
            <div
              key={badge.id}
              className="glass-panel-dark"
              style={{
                padding: '28px 24px',
                borderRadius: '24px',
                border: isUnlocked ? `2px solid ${badge.color}` : '1.5px solid rgba(255, 255, 255, 0.08)',
                background: isUnlocked ? 'var(--bg-card-dark)' : 'rgba(10, 15, 30, 0.65)',
                boxShadow: isUnlocked ? `0 12px 30px rgba(0,0,0,0.35), 0 0 25px ${badge.color}44` : 'none',
                opacity: isUnlocked ? 1 : 0.65,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: '260px',
                position: 'relative'
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <div style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: isUnlocked ? badge.color : '#334155',
                    color: '#000000',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '28px',
                    boxShadow: isUnlocked ? `0 0 20px ${badge.color}88` : 'none'
                  }}>
                    {isUnlocked ? '🏅' : '🔒'}
                  </div>

                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '12px',
                    background: isUnlocked ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.08)',
                    color: isUnlocked ? '#10B981' : '#94A3B8',
                    border: isUnlocked ? '1px solid #10B981' : 'none'
                  }}>
                    {isUnlocked ? 'EARNED ✨' : 'LOCKED'}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '8px' }}>
                  {badge.name}
                </h3>

                <p style={{ fontSize: '0.92rem', color: '#94A3B8', lineHeight: 1.5, marginBottom: '16px' }}>
                  {badge.description}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '0.85rem'
              }}>
                <span style={{ color: '#FFD700', fontWeight: 800 }}>
                  🪙 Reward: +{badge.xpReward || 50} XP
                </span>
                <span style={{ color: '#94A3B8', fontSize: '0.78rem' }}>
                  {isUnlocked ? 'Verified by Dr. Byte' : 'Complete World Boss'}
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
