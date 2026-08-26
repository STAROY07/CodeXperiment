import React from 'react';
import { LEADERBOARD_USERS } from '../../data/gameData';
import { useGame } from '../../context/GameContext';
import { Trophy, Star, Coins, Flame, Medal } from 'lucide-react';

export const Leaderboard = ({ onBackToMap }) => {
  const { gameState } = useGame();

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  return (
    <div className="game-container" style={{ maxWidth: '860px', paddingBottom: '80px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFD700, #FF8C42)',
          margin: '0 auto 12px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '32px',
          boxShadow: '0 0 25px rgba(255, 215, 0, 0.4)'
        }}>
          🏆
        </div>
        <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', color: '#0F172A', marginBottom: '6px' }}>
          Weekly Top Coders & Explorers
        </h2>
        <p style={{ color: '#64748B', fontSize: '0.92rem' }}>
          Friendly community showcase! Keep coding and experimenting to climb the ranks.
        </p>
      </div>

      {/* Leaderboard Table List */}
      <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {LEADERBOARD_USERS.map((user) => {
            const isTop3 = user.rank <= 3;
            return (
              <div
                key={user.rank}
                className="glass-panel-dark"
                style={{
                  padding: '16px 20px',
                  borderRadius: '18px',
                  border: isTop3 ? `1.5px solid ${user.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isTop3 ? `linear-gradient(90deg, ${user.color}20, rgba(15, 23, 42, 0.85))` : 'rgba(15, 23, 42, 0.65)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontFamily: 'var(--font-game)', fontSize: '1.4rem', width: '36px', textAlign: 'center' }}>
                    {getRankBadge(user.rank)}
                  </span>

                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '22px'
                  }}>
                    {user.avatar}
                  </div>

                  <div>
                    <h4 style={{ fontSize: '1.05rem', color: '#FFFFFF', marginBottom: '2px' }}>
                      {user.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: user.color, fontWeight: 800 }}>
                      {user.badge}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FFD700', fontWeight: 700, fontSize: '0.9rem' }}>
                    <Star size={16} />
                    <span>{user.xp} XP</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FF6B35', fontWeight: 700, fontSize: '0.9rem' }}>
                    <Flame size={16} />
                    <span>{user.streak}d</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
