import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { Sparkles, MessageCircle, X, HelpCircle, Lightbulb } from 'lucide-react';

export const MascotGuide = ({ message, customTip, mood = 'happy' }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [currentMood, setCurrentMood] = useState(mood);
  const { gameState } = useGame();

  const getMascotFace = () => {
    switch (currentMood) {
      case 'cheering':
        return '🤖✨';
      case 'thinking':
        return '🤖💡';
      case 'alert':
        return '🤖🚨';
      case 'scientist':
        return '🤖🧪';
      case 'happy':
      default:
        return '🤖⚡';
    }
  };

  const handlePoke = () => {
    soundFx.playClick();
    const moods = ['cheering', 'thinking', 'happy', 'scientist'];
    const randomMood = moods[Math.floor(Math.random() * moods.length)];
    setCurrentMood(randomMood);
  };

  const defaultMessages = [
    `Welcome back, ${gameState.playerName}! Let’s build something incredible today!`,
    `Did you know? Every webpage in the world starts with HTML tags!`,
    `Need help? Click the Hint button anytime or ask me!`,
    `Experimenting and making mistakes is how the best coders level up!`
  ];

  const displayMessage = message || customTip || defaultMessages[Math.floor(Math.random() * defaultMessages.length)];

  return (
    <div style={{
      position: 'fixed',
      bottom: '16px',
      right: '16px',
      zIndex: 40,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      pointerEvents: 'none',
      maxWidth: 'calc(100vw - 32px)'
    }}>
      {/* Speech Bubble */}
      {isOpen && (
        <div 
          className="glass-panel animate-float"
          style={{
            pointerEvents: 'auto',
            maxWidth: 'min(300px, calc(100vw - 40px))',
            marginBottom: '10px',
            padding: '14px 16px',
            border: '2px solid rgba(0, 210, 255, 0.4)',
            boxShadow: '0 10px 25px rgba(0,0,0,0.5), 0 0 20px rgba(0, 210, 255, 0.2)',
            position: 'relative',
            background: 'rgba(15, 23, 42, 0.95)',
            borderRadius: '18px 18px 4px 18px'
          }}
        >
          {/* Close button */}
          <button
            onClick={() => setIsOpen(false)}
            style={{
              position: 'absolute',
              top: '6px',
              right: '6px',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              padding: '2px'
            }}
          >
            <X size={14} />
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <span style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              color: 'var(--neon-cyan)',
              letterSpacing: '0.5px'
            }}>
              Dr. Byte (Lab AI)
            </span>
            <Sparkles size={12} color="#00d2ff" />
          </div>

          <p style={{
            fontSize: '0.88rem',
            lineHeight: 1.45,
            color: '#f1f5f9',
            fontFamily: 'var(--font-ui)',
            fontWeight: 500
          }}>
            {displayMessage}
          </p>
        </div>
      )}

      {/* Mascot Avatar Button */}
      <div 
        onClick={() => {
          if (!isOpen) {
            soundFx.playHint();
            setIsOpen(true);
          } else {
            handlePoke();
          }
        }}
        style={{
          pointerEvents: 'auto',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00d2ff, #a855f7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          boxShadow: '0 0 20px rgba(0, 210, 255, 0.6), 0 6px 12px rgba(0,0,0,0.4)',
          border: '2px solid #ffffff',
          fontSize: '26px',
          transition: 'transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.15) rotate(6deg)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1) rotate(0deg)'}
        title="Click Dr. Byte for helpful advice!"
      >
        {getMascotFace()}
      </div>
    </div>
  );
};
