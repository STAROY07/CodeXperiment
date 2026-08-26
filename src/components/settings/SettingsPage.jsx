import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { 
  Settings, 
  User, 
  Volume2, 
  VolumeX, 
  Eye, 
  Bell, 
  RotateCcw, 
  Check, 
  ShieldCheck, 
  Save, 
  Sun, 
  Moon, 
  Sparkles,
  Award
} from 'lucide-react';

export const SettingsPage = ({ onBackToMap }) => {
  const { gameState, updateProfile, toggleSound, resetProgress } = useGame();

  const [nameInput, setNameInput] = useState(gameState.playerName);
  const [selectedAvatar, setSelectedAvatar] = useState(gameState.avatar);
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [fontSize, setFontSize] = useState('medium'); // 'small' | 'medium' | 'large'
  const [highContrast, setHighContrast] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const avatars = ['🤖', '🚀', '🧪', '👾', '⭐', '⚡', '🐱‍💻', '🧙‍♂️', '🎨', '🛸', '🦁', '🦉'];

  const handleSaveProfile = () => {
    soundFx.playCoin();
    updateProfile(nameInput.trim() || 'Cosmic Coder', selectedAvatar);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all game progress? This cannot be undone.')) {
      resetProgress();
      soundFx.playError();
      alert('Game progress has been reset to Level 1.');
    }
  };

  return (
    <div className="page-container" style={{ maxWidth: '880px' }}>
      
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #00D2FF, #8B5CF6)',
          margin: '0 auto 12px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 0 25px rgba(0, 210, 255, 0.4)'
        }}>
          ⚙️
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', color: '#0F172A', marginBottom: '8px', fontWeight: 900 }}>
          GAME SETTINGS
        </h1>
        <p style={{ color: '#64748B', fontSize: '1.05rem' }}>
          Personalize your CodeXperiment laboratory, controls, audio, and accessibility.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
        
        {/* Section 1: Profile Settings */}
        <div className="card-cream">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <User size={22} color="#0284C7" />
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>Explorer Profile</h2>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
              Display Name / Codename:
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: '14px',
                border: '1.5px solid #CBD5E1',
                fontFamily: 'var(--font-game)',
                fontSize: '1.1rem',
                color: '#0F172A',
                outline: 'none',
                background: '#FFFFFF'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#334155', marginBottom: '10px' }}>
              Choose Lab Avatar:
            </label>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {avatars.map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedAvatar(emoji);
                  }}
                  style={{
                    width: '50px',
                    height: '50px',
                    borderRadius: '14px',
                    background: selectedAvatar === emoji ? 'rgba(0, 210, 255, 0.15)' : '#F8FAFC',
                    border: selectedAvatar === emoji ? '2.5px solid #00D2FF' : '1.5px solid #E2E8F0',
                    fontSize: '26px',
                    cursor: 'pointer',
                    transform: selectedAvatar === emoji ? 'scale(1.1)' : 'scale(1)',
                    transition: 'all 0.15s'
                  }}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handleSaveProfile}
            className="btn-game-primary"
            style={{ fontSize: '1rem', padding: '12px 24px' }}
          >
            <Save size={18} />
            <span>{savedSuccess ? 'Profile Saved! ✨' : 'Save Profile Changes'}</span>
          </button>
        </div>

        {/* Section 2: Game & Audio Controls */}
        <div className="card-cream">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Volume2 size={22} color="#059669" />
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>Game Audio & Animation</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            {/* Sound FX Switch */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F1F5F9' }}>
              <div>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1rem' }}>Sound Effects (SFX)</div>
                <div style={{ color: '#64748B', fontSize: '0.85rem' }}>Pings, level-up fanfares, and button clicks</div>
              </div>
              <button
                onClick={() => toggleSound()}
                style={{
                  background: gameState.soundEnabled ? '#10B981' : '#E2E8F0',
                  color: gameState.soundEnabled ? '#FFFFFF' : '#64748B',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '30px',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {gameState.soundEnabled ? 'ENABLED' : 'MUTED'}
              </button>
            </div>

            {/* Background Music */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #F1F5F9' }}>
              <div>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1rem' }}>Ambient Synth Music</div>
                <div style={{ color: '#64748B', fontSize: '0.85rem' }}>Subtle futuristic cyber-lab soundtrack</div>
              </div>
              <button
                onClick={() => setMusicEnabled(!musicEnabled)}
                style={{
                  background: musicEnabled ? '#10B981' : '#E2E8F0',
                  color: musicEnabled ? '#FFFFFF' : '#64748B',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '30px',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {musicEnabled ? 'ENABLED' : 'MUTED'}
              </button>
            </div>

            {/* Floating Animations */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0' }}>
              <div>
                <div style={{ fontWeight: 700, color: '#0F172A', fontSize: '1rem' }}>UI Floating & Glow Effects</div>
                <div style={{ color: '#64748B', fontSize: '0.85rem' }}>Visual particle pulses and card hover float</div>
              </div>
              <button
                onClick={() => setAnimationsEnabled(!animationsEnabled)}
                style={{
                  background: animationsEnabled ? '#0284C7' : '#E2E8F0',
                  color: animationsEnabled ? '#FFFFFF' : '#64748B',
                  border: 'none',
                  padding: '8px 18px',
                  borderRadius: '30px',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {animationsEnabled ? 'ON' : 'OFF'}
              </button>
            </div>

          </div>
        </div>

        {/* Section 3: Accessibility & Learning Comfort */}
        <div className="card-cream">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <Eye size={22} color="#8B5CF6" />
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>Accessibility & Readability</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#334155', marginBottom: '8px' }}>
                Code & Text Size:
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {[
                  { id: 'small', label: 'Standard (14px)' },
                  { id: 'medium', label: 'Comfortable (16px)' },
                  { id: 'large', label: 'Large (18px)' }
                ].map((sz) => (
                  <button
                    key={sz.id}
                    onClick={() => setFontSize(sz.id)}
                    style={{
                      background: fontSize === sz.id ? 'rgba(139, 92, 246, 0.15)' : '#F8FAFC',
                      color: fontSize === sz.id ? '#7C3AED' : '#475569',
                      border: fontSize === sz.id ? '2px solid #8B5CF6' : '1.5px solid #CBD5E1',
                      padding: '10px 16px',
                      borderRadius: '12px',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      cursor: 'pointer'
                    }}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Account & Progress Management */}
        <div className="card-cream" style={{ border: '1.5px solid rgba(239, 68, 68, 0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <RotateCcw size={22} color="#EF4444" />
            <h2 style={{ fontSize: '1.35rem', color: '#EF4444' }}>Danger Zone: Progress Reset</h2>
          </div>

          <p style={{ fontSize: '0.9rem', color: '#64748B', lineHeight: 1.5, marginBottom: '18px' }}>
            Resetting your progress will clear completed levels, stars, badges, and coins, returning you to the beginning of World 1.
          </p>

          <button
            onClick={handleReset}
            style={{
              background: '#FEE2E2',
              color: '#B91C1C',
              border: '1.5px solid #F87171',
              padding: '10px 20px',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            Reset All Game Progress
          </button>
        </div>

      </div>

    </div>
  );
};
