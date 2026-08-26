import React, { useState } from 'react';
import { LEADERBOARD_USERS } from '../../data/gameData';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { Trophy, Star, Coins, Flame, Medal, Sparkles } from 'lucide-react';

export const Leaderboard = ({ onBackToMap }) => {
  const { gameState } = useGame();
  const [tab, setTab] = useState('weekly'); // 'weekly' | 'monthly' | 'allTime'

  const getRankBadge = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  // Adjust scores slightly per tab for realistic game feel
  const users = LEADERBOARD_USERS.map(u => ({
    ...u,
    displayXp: tab === 'weekly' ? u.xp : tab === 'monthly' ? u.xp * 3 + 150 : u.xp * 8 + 600
  }));

  return (
    <div className="page-container" style={{ maxWidth: '960px' }}>
      
      {/* Top Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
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
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: '#0F172A', marginBottom: '8px', fontWeight: 900 }}>
          RANKS & LEADERBOARD
        </h1>
        <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '600px', margin: '0 auto' }}>
          Friendly community showcase! Solve challenges and level up your lab skills to climb the leaderboard.
        </p>

        {/* Period Selector Tabs */}
        <div style={{
          display: 'inline-flex',
          background: '#FFFFFF',
          padding: '6px',
          borderRadius: '50px',
          border: '1.5px solid #CBD5E1',
          marginTop: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          {[
            { id: 'weekly', label: '⚡ Weekly Sprint' },
            { id: 'monthly', label: '📅 Monthly Masters' },
            { id: 'allTime', label: '👑 Hall of Fame' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => {
                soundFx.playClick();
                setTab(t.id);
              }}
              style={{
                background: tab === t.id ? '#0F172A' : 'transparent',
                color: tab === t.id ? '#FFFFFF' : '#475569',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '40px',
                fontFamily: 'var(--font-game)',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s'
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Leaderboard Table Card */}
      <div className="card-cream" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {users.map((user) => {
            const isTop3 = user.rank <= 3;
            return (
              <div
                key={user.rank}
                className="glass-panel-dark"
                style={{
                  padding: '20px 24px',
                  borderRadius: '20px',
                  border: isTop3 ? `2px solid ${user.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                  background: isTop3 ? `linear-gradient(90deg, ${user.color}22, rgba(15, 23, 42, 0.95))` : 'rgba(15, 23, 42, 0.75)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px',
                  boxShadow: isTop3 ? `0 8px 24px rgba(0,0,0,0.35), 0 0 15px ${user.color}33` : 'none'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{
                    fontFamily: 'var(--font-game)',
                    fontSize: isTop3 ? '1.8rem' : '1.2rem',
                    width: '42px',
                    textAlign: 'center',
                    fontWeight: 900,
                    color: isTop3 ? user.color : '#94A3B8'
                  }}>
                    {getRankBadge(user.rank)}
                  </span>

                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '26px',
                    border: `1.5px solid ${user.color}66`
                  }}>
                    {user.avatar}
                  </div>

                  <div>
                    <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF', marginBottom: '2px' }}>
                      {user.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.78rem', color: user.color, fontWeight: 800 }}>
                        {user.badge}
                      </span>
                      <span style={{ color: '#64748B', fontSize: '0.75rem' }}>•</span>
                      <span style={{ color: '#94A3B8', fontSize: '0.78rem' }}>Level {user.level}</span>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FFD700', fontWeight: 800, fontSize: '1.05rem' }}>
                    <Star size={18} fill="#FFD700" color="#FFD700" />
                    <span>{user.displayXp} XP</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FF6B35', fontWeight: 800, fontSize: '0.95rem' }}>
                    <Flame size={18} fill="#FF6B35" />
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
