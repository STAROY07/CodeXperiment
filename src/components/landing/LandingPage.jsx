import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { 
  Rocket, 
  Sparkles, 
  Gamepad2, 
  Code2, 
  Bug, 
  Trophy, 
  Globe, 
  HelpCircle, 
  ArrowRight, 
  CheckCircle2,
  Atom,
  Flame,
  Star
} from 'lucide-react';

export const LandingPage = ({ onStartGame, onOpenAssessment }) => {
  const { gameState } = useGame();
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [flaskColor, setFlaskColor] = useState('#00d2ff');

  const handleStart = () => {
    soundFx.playLevelUp();
    onStartGame();
  };

  const featureCards = [
    {
      icon: <Gamepad2 size={28} color="#00d2ff" />,
      title: '🎮 Learn Through Games',
      desc: 'No dry lectures! Solve sci-fi lab puzzles, match tags, and mix style potions.',
      color: 'rgba(0, 210, 255, 0.15)',
      border: '#00d2ff'
    },
    {
      icon: <Code2 size={28} color="#ff6b35" />,
      title: '💻 Write Real Code',
      desc: 'Gradually transition from drag-and-drop to writing authentic HTML, CSS & JavaScript.',
      color: 'rgba(255, 107, 53, 0.15)',
      border: '#ff6b35'
    },
    {
      icon: <Bug size={28} color="#ff3366" />,
      title: '🐞 Hunt Cyber Bugs',
      desc: 'Use diagnostic scanners to find missing brackets, broken tags, and typos like a pro.',
      color: 'rgba(255, 51, 102, 0.15)',
      border: '#ff3366'
    },
    {
      icon: <Trophy size={28} color="#ffd700" />,
      title: '🏆 Earn Epic Rewards',
      desc: 'Collect XP, coins, streak badges, stars, and unlock master scientist ranks!',
      color: 'rgba(255, 215, 0, 0.15)',
      border: '#ffd700'
    },
    {
      icon: <Globe size={28} color="#a855f7" />,
      title: '🚀 Build Live Websites',
      desc: 'Craft gamer cards, cosmic pizza menus, and virtual pet stations with instant preview.',
      color: 'rgba(168, 85, 247, 0.15)',
      border: '#a855f7'
    }
  ];

  return (
    <div className="game-container" style={{ paddingBottom: '80px' }}>
      
      {/* Hero Section */}
      <section style={{
        minHeight: '75vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px',
        padding: '40px 0 20px 0'
      }}>
        
        {/* Left Column: Headline & Action Buttons */}
        <div style={{ flex: '1 1 500px', maxWidth: '640px' }}>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0, 210, 255, 0.12)',
            border: '1px solid rgba(0, 210, 255, 0.4)',
            padding: '6px 16px',
            borderRadius: '30px',
            marginBottom: '20px'
          }}>
            <Sparkles size={16} color="#00d2ff" />
            <span style={{ fontSize: '0.85rem', color: '#00d2ff', fontWeight: 700, letterSpacing: '0.5px' }}>
              NEXT-GEN GAMIFIED WEB LEARNING
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.1,
            marginBottom: '16px',
            fontWeight: 900
          }}>
            <span style={{
              background: 'linear-gradient(135deg, #ffffff 30%, #94a3b8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Code
            </span>
            <span style={{
              background: 'linear-gradient(135deg, #00d2ff, #ffd700, #ff6b35)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Xperiment
            </span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-game)',
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#38bdf8',
            marginBottom: '16px',
            letterSpacing: '0.5px'
          }}>
            Play. Experiment. Code. Level Up. 🧪
          </p>

          <p style={{
            fontSize: '1.05rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '32px'
          }}>
            Step into the futuristic digital laboratory! Learn to build real websites with HTML, CSS & JavaScript by playing interactive games, squashing cyber bugs, and crafting live web apps!
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={handleStart}
              className="btn-game-primary"
              style={{ fontSize: '1.25rem', padding: '14px 34px' }}
            >
              <Rocket size={22} />
              <span>START EXPERIMENT 🚀</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setShowHowItWorks(true);
              }}
              className="btn-game-secondary"
              style={{ fontSize: '1.05rem', padding: '14px 24px' }}
            >
              <HelpCircle size={18} />
              <span>HOW IT WORKS</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onOpenAssessment();
              }}
              className="btn-game-secondary"
              style={{
                fontSize: '1.05rem',
                padding: '14px 24px',
                borderColor: 'rgba(255, 215, 0, 0.4)',
                color: '#ffd700'
              }}
            >
              <Star size={18} color="#ffd700" />
              <span>CEP PRE-TEST</span>
            </button>
          </div>

          {/* Quick Stats Pill */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginTop: '36px',
            paddingTop: '24px',
            borderTop: '1px solid var(--border-glass)'
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#00d2ff', fontWeight: 800 }}>
                6 WORLDS
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>HTML to Master IDE</div>
            </div>
            <div style={{ width: '1px', height: '30px', background: 'var(--border-glass)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#ffd700', fontWeight: 800 }}>
                24+ LABS
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Puzzles & Projects</div>
            </div>
            <div style={{ width: '1px', height: '30px', background: 'var(--border-glass)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#10b981', fontWeight: 800 }}>
                100% FUN
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Kids & Beginners</div>
            </div>
          </div>

        </div>

        {/* Right Column: Animated Futuristic Chemistry Flask & Mascot */}
        <div style={{
          flex: '1 1 380px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div 
            className="glass-panel animate-float"
            style={{
              width: '100%',
              maxWidth: '420px',
              padding: '36px 28px',
              borderRadius: '32px',
              border: `2px solid ${flaskColor}`,
              boxShadow: `0 20px 60px rgba(0,0,0,0.6), 0 0 35px ${flaskColor}66`,
              textAlign: 'center',
              position: 'relative',
              background: 'radial-gradient(circle at 50% 30%, rgba(30, 41, 59, 0.9), rgba(15, 23, 42, 0.95))',
              transition: 'border-color 0.4s, box-shadow 0.4s'
            }}
          >
            {/* Top Badge */}
            <div style={{
              display: 'inline-block',
              background: 'rgba(0, 0, 0, 0.4)',
              border: '1px solid var(--border-glass)',
              padding: '4px 14px',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: '#38bdf8',
              marginBottom: '16px'
            }}>
              INTERACTIVE CODE REACTOR ⚡
            </div>

            {/* Main Interactive Flask Illustration */}
            <div style={{
              width: '180px',
              height: '210px',
              margin: '0 auto 20px auto',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              
              {/* Flask Outer SVG */}
              <svg width="180" height="210" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Flask Glass Body */}
                <path 
                  d="M85 30 L85 80 L35 190 C25 210 40 230 65 230 L135 230 C160 230 175 210 165 190 L115 80 L115 30 Z" 
                  stroke="rgba(255, 255, 255, 0.6)" 
                  strokeWidth="6" 
                  fill="rgba(15, 23, 42, 0.6)" 
                />
                {/* Flask Lip */}
                <rect x="75" y="20" width="50" height="12" rx="6" fill="#ffffff" />
                
                {/* Glowing Liquid */}
                <path 
                  d="M50 160 Q100 180 150 160 L160 190 C168 208 155 224 135 224 L65 224 C45 224 32 208 40 190 Z" 
                  fill={flaskColor} 
                  opacity="0.85"
                />

                {/* Code symbol inside liquid */}
                <text x="100" y="200" textAnchor="middle" fill="#000000" fontFamily="var(--font-code)" fontWeight="900" fontSize="24">
                  &lt;/&gt;
                </text>
              </svg>

              {/* Floating Bubbles */}
              <div className="bubble" style={{ width: '12px', height: '12px', bottom: '40px', left: '70px', animationDelay: '0.2s' }} />
              <div className="bubble" style={{ width: '8px', height: '8px', bottom: '50px', right: '70px', animationDelay: '1.1s' }} />
              <div className="bubble" style={{ width: '14px', height: '14px', bottom: '35px', left: '95px', animationDelay: '2s' }} />
            </div>

            {/* Interactive Color Mixing Switcher */}
            <div style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>
                Click to synthesize element:
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                <button
                  onClick={() => {
                    soundFx.playCoin();
                    setFlaskColor('#ff6b35');
                  }}
                  style={{
                    background: '#ff6b35',
                    border: 'none',
                    color: '#ffffff',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  HTML &lt;/&gt;
                </button>

                <button
                  onClick={() => {
                    soundFx.playCoin();
                    setFlaskColor('#00d2ff');
                  }}
                  style={{
                    background: '#00d2ff',
                    border: 'none',
                    color: '#000000',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  CSS &#123; &#125;
                </button>

                <button
                  onClick={() => {
                    soundFx.playCoin();
                    setFlaskColor('#ffd700');
                  }}
                  style={{
                    background: '#ffd700',
                    border: 'none',
                    color: '#000000',
                    padding: '6px 12px',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    cursor: 'pointer'
                  }}
                >
                  JS ( ) =&gt;
                </button>
              </div>
            </div>

            <div style={{
              background: 'rgba(0, 0, 0, 0.4)',
              borderRadius: '14px',
              padding: '10px',
              fontSize: '0.85rem',
              color: '#cbd5e1'
            }}>
              🤖 Dr. Byte: <em>"Ready for your first scientific discovery?"</em>
            </div>

          </div>
        </div>

      </section>

      {/* Feature Cards Grid */}
      <section style={{ marginTop: '30px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>
            WHY STUDENTS LOVE <span style={{ color: '#00d2ff' }}>CODEXPERIMENT</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
            Built specifically to turn complex programming concepts into engaging adventure levels.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px'
        }}>
          {featureCards.map((feat, idx) => (
            <div
              key={idx}
              className="glass-panel glass-panel-interactive"
              style={{
                padding: '24px 18px',
                borderRadius: '20px',
                background: `linear-gradient(180deg, ${feat.color}, rgba(15, 23, 42, 0.9))`,
                border: `1.5px solid ${feat.border}44`,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                background: 'rgba(0, 0, 0, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: `1px solid ${feat.border}`
              }}>
                {feat.icon}
              </div>

              <h3 style={{ fontSize: '1.15rem', color: '#ffffff' }}>
                {feat.title}
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.45 }}>
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div className="modal-overlay" style={{ zIndex: 100 }}>
          <div 
            className="glass-panel"
            style={{
              width: '90%',
              maxWidth: '540px',
              background: '#090d1a',
              border: '2px solid var(--neon-cyan)',
              borderRadius: '28px',
              padding: '28px',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h2 style={{ fontFamily: 'var(--font-game)', fontSize: '1.6rem', color: '#ffffff' }}>
                🧪 How CodeXperiment Works
              </h2>
              <button
                onClick={() => setShowHowItWorks(false)}
                style={{ background: 'transparent', border: 'none', color: '#ffffff', fontSize: '20px', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '24px' }}>1️⃣</span>
                <div>
                  <h4 style={{ color: '#00d2ff', fontSize: '1rem' }}>Fun Visual Mini-Games</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Match tags, change potion colors, and align magnetic batteries without getting overwhelmed.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '24px' }}>2️⃣</span>
                <div>
                  <h4 style={{ color: '#ff6b35', fontSize: '1rem' }}>Write Real Code Step-by-Step</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Gradually move from simple guided tags to writing real CSS and JavaScript.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '24px' }}>3️⃣</span>
                <div>
                  <h4 style={{ color: '#ff3366', fontSize: '1rem' }}>Squash Cyber Bugs</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Learn debugging naturally by fixing broken webpages with progressive hints.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '24px' }}>4️⃣</span>
                <div>
                  <h4 style={{ color: '#10b981', fontSize: '1rem' }}>Assemble Live Web Apps</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    Build and customize your own real web projects with an instant live preview window!
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowHowItWorks(false);
                handleStart();
              }}
              className="btn-game-primary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <span>LET'S START PLAYING! 🚀</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
