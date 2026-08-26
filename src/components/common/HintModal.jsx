import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { Lightbulb, Coins, X, Check, Lock, Sparkles } from 'lucide-react';

export const HintModal = ({ levelId, hints = [], isOpen, onClose }) => {
  const { gameState, useHint } = useGame();
  const [unlockedTier, setUnlockedTier] = useState(1); // 1st hint is free/low-cost

  if (!isOpen) return null;

  const hintCosts = [0, 15, 25]; // Tier 1 free, Tier 2 15 coins, Tier 3 25 coins

  const handleUnlockHint = (index) => {
    const cost = hintCosts[index] || 15;
    if (index + 1 > unlockedTier) {
      const success = useHint(levelId, index, cost);
      if (success) {
        setUnlockedTier(index + 1);
      }
    }
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 90 }}>
      <div 
        className="glass-panel"
        style={{
          width: '90%',
          maxWidth: '460px',
          background: 'linear-gradient(180deg, #111827, #0b0f19)',
          border: '2px solid rgba(255, 215, 0, 0.5)',
          borderRadius: '24px',
          padding: '24px',
          boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(255, 215, 0, 0.25)',
          position: 'relative'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(255, 215, 0, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid #ffd700'
            }}>
              <Lightbulb size={20} color="#ffd700" />
            </div>
            <div>
              <h3 style={{ fontFamily: 'var(--font-game)', fontSize: '1.25rem', color: '#ffffff' }}>
                Science Lab Hints
              </h3>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Your Coins: <strong style={{ color: '#ffd700' }}>🪙 {gameState.coins}</strong>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Mascot note */}
        <div style={{
          background: 'rgba(0, 210, 255, 0.1)',
          border: '1px solid rgba(0, 210, 255, 0.25)',
          borderRadius: '14px',
          padding: '10px 14px',
          marginBottom: '18px',
          display: 'flex',
          gap: '10px',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '20px' }}>🤖</span>
          <p style={{ fontSize: '0.82rem', color: '#e2e8f0', lineHeight: 1.35 }}>
            Try to solve the puzzle yourself first! Using fewer hints gives you all <strong>3 Stars ⭐⭐⭐</strong>!
          </p>
        </div>

        {/* 3 Tier List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
          {hints.map((hintText, idx) => {
            const isUnlocked = idx < unlockedTier;
            const cost = hintCosts[idx];
            const canAfford = gameState.coins >= cost;

            return (
              <div
                key={idx}
                style={{
                  background: isUnlocked ? 'rgba(255, 215, 0, 0.08)' : 'rgba(255, 255, 255, 0.03)',
                  border: isUnlocked ? '1.5px solid rgba(255, 215, 0, 0.4)' : '1px solid var(--border-glass)',
                  borderRadius: '16px',
                  padding: '14px',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: isUnlocked ? '#ffd700' : 'var(--text-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {idx === 0 && '💡 Hint 1 (Concept)'}
                    {idx === 1 && '🔍 Hint 2 (Code Clue)'}
                    {idx === 2 && '🎯 Hint 3 (Exact Solution)'}
                  </span>

                  {isUnlocked ? (
                    <span style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px' }}>
                      <Check size={14} /> Unlocked
                    </span>
                  ) : (
                    <button
                      onClick={() => handleUnlockHint(idx)}
                      disabled={!canAfford}
                      style={{
                        background: canAfford ? 'linear-gradient(135deg, #ffd700, #ff8c42)' : '#334155',
                        border: 'none',
                        color: canAfford ? '#000000' : '#94a3b8',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        padding: '4px 10px',
                        borderRadius: '12px',
                        cursor: canAfford ? 'pointer' : 'not-allowed',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px'
                      }}
                    >
                      <Lock size={12} />
                      <span>{cost === 0 ? 'FREE' : `Unlock (🪙 ${cost})`}</span>
                    </button>
                  )}
                </div>

                <div style={{
                  fontSize: '0.9rem',
                  color: isUnlocked ? '#f8fafc' : '#64748b',
                  lineHeight: 1.4,
                  filter: isUnlocked ? 'none' : 'blur(4px)',
                  fontFamily: idx === 2 && isUnlocked ? 'var(--font-code)' : 'var(--font-ui)',
                  background: idx === 2 && isUnlocked ? 'rgba(0,0,0,0.3)' : 'transparent',
                  padding: idx === 2 && isUnlocked ? '6px 10px' : '0',
                  borderRadius: '8px'
                }}>
                  {hintText}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer close */}
        <button
          onClick={() => {
            soundFx.playClick();
            onClose();
          }}
          className="btn-game-primary"
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <span>GOT IT, LET'S CODE! 🚀</span>
        </button>

      </div>
    </div>
  );
};
