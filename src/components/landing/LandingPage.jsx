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
  Star,
  Zap,
  Play
} from 'lucide-react';

export const LandingPage = ({ onStartGame, onOpenAssessment }) => {
  const { gameState } = useGame();
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [flaskColor, setFlaskColor] = useState('#00D2FF');

  const handleStart = () => {
    soundFx.playLevelUp();
    onStartGame();
  };

  const featureCards = [
    {
      icon: <Gamepad2 size={28} color="#00D2FF" />,
      title: '🎮 Learn Through Games',
      desc: 'No dry lectures! Solve sci-fi lab puzzles, match tags, and mix style potions.',
      color: '#00D2FF',
      glow: 'rgba(0, 210, 255, 0.25)'
    },
    {
      icon: <Code2 size={28} color="#FF6B35" />,
      title: '💻 Write Real Code',
      desc: 'Gradually transition from drag-and-drop to writing authentic HTML, CSS & JavaScript.',
      color: '#FF6B35',
      glow: 'rgba(255, 107, 53, 0.25)'
    },
    {
      icon: <Bug size={28} color="#FF3366" />,
      title: '🐞 Hunt Cyber Bugs',
      desc: 'Use diagnostic scanners to find missing brackets, broken tags, and typos like a pro.',
      color: '#FF3366',
      glow: 'rgba(255, 51, 102, 0.25)'
    },
    {
      icon: <Trophy size={28} color="#FFD700" />,
      title: '🏆 Earn Epic Rewards',
      desc: 'Collect XP, coins, streak badges, stars, and unlock master scientist ranks!',
      color: '#FFD700',
      glow: 'rgba(255, 215, 0, 0.25)'
    },
    {
      icon: <Globe size={28} color="#A855F7" />,
      title: '🚀 Build Live Websites',
      desc: 'Craft gamer cards, cosmic pizza menus, and virtual pet stations with instant preview.',
      color: '#A855F7',
      glow: 'rgba(168, 85, 247, 0.25)'
    }
  ];

  const worldRoadmap = [
    { num: 1, title: 'HTML Lab', desc: 'Structure digital skeletons & launchpad cards', icon: '🧬', color: '#FF6B35' },
    { num: 2, title: 'CSS Studio', desc: 'Color mix potions, power buttons & flexbox', icon: '🎨', color: '#00D2FF' },
    { num: 3, title: 'JS Arena', desc: 'Energize spells, variables & clicker reactor', icon: '⚡', color: '#FFD700' },
    { num: 4, title: 'Bug Hunter', desc: 'Radar diagnostic scanners & mainframe fixes', icon: '🐞', color: '#FF3366' },
    { num: 5, title: 'Web Builder', desc: 'Side-by-side IDE with live interactive apps', icon: '🚀', color: '#A855F7' },
    { num: 6, title: 'Web Master', desc: 'Grandmaster challenge with automated grader', icon: '👑', color: '#10B981' }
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
        gap: '36px',
        padding: '30px 0 20px 0'
      }}>
        
        {/* Left Column: Headline & Action Buttons */}
        <div style={{ flex: '1 1 480px', maxWidth: '640px' }}>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(0, 210, 255, 0.12)',
            border: '1.5px solid rgba(0, 210, 255, 0.4)',
            padding: '6px 16px',
            borderRadius: '30px',
            marginBottom: '16px'
          }}>
            <Sparkles size={16} color="#00D2FF" />
            <span style={{ fontSize: '0.85rem', color: '#0284C7', fontWeight: 800, letterSpacing: '0.5px' }}>
              NEXT-GEN GAMIFIED WEB CODING
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.2rem, 5.5vw, 3.8rem)',
            lineHeight: 1.12,
            marginBottom: '14px',
            fontWeight: 900,
            color: '#0F172A'
          }}>
            Code
            <span style={{
              background: 'linear-gradient(135deg, #00D2FF, #F59E0B, #FF6B35)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Xperiment
            </span>
          </h1>

          <p style={{
            fontFamily: 'var(--font-game)',
            fontSize: 'clamp(1.15rem, 2.5vw, 1.55rem)',
            color: '#0284C7',
            marginBottom: '14px',
            letterSpacing: '0.4px',
            fontWeight: 700
          }}>
            Play. Experiment. Code. Level Up. 🧪
          </p>

          <p style={{
            fontSize: '1.05rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '28px'
          }}>
            Step into the playful cyber laboratory! Learn to build real websites with <strong>HTML, CSS & JavaScript</strong> by solving mini-games, squashing cyber bugs, and creating live projects.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={handleStart}
              className="btn-game-primary"
              style={{ fontSize: '1.2rem', padding: '14px 32px' }}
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
              style={{ fontSize: '1rem', padding: '12px 22px' }}
            >
              <HelpCircle size={18} color="#0284C7" />
              <span>HOW IT WORKS</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                onOpenAssessment();
              }}
              className="btn-game-secondary"
              style={{
                fontSize: '1rem',
                padding: '12px 22px',
                borderColor: 'rgba(245, 158, 11, 0.4)',
                color: '#B45309',
                backgroundColor: 'rgba(254, 243, 199, 0.6)'
              }}
            >
              <Star size={18} color="#F59E0B" />
              <span>CEP PRE-TEST</span>
            </button>
          </div>

          {/* Quick Stats Banner */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginTop: '32px',
            paddingTop: '20px',
            borderTop: '1.5px solid rgba(15, 23, 42, 0.08)',
            flexWrap: 'wrap'
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.45rem', color: '#0284C7', fontWeight: 800 }}>
                6 WORLDS
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>HTML to Master IDE</div>
            </div>
            <div style={{ width: '1px', height: '28px', background: 'rgba(15, 23, 42, 0.12)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.45rem', color: '#D97706', fontWeight: 800 }}>
                24+ LABS
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Puzzles & Projects</div>
            </div>
            <div style={{ width: '1px', height: '28px', background: 'rgba(15, 23, 42, 0.12)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.45rem', color: '#059669', fontWeight: 800 }}>
                100% FUN
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Interactive & Gamified</div>
            </div>
          </div>

        </div>

        {/* Right Column: Prominent Logo Emblem & Interactive Flask */}
        <div style={{
          flex: '1 1 360px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div 
            className="glass-panel-dark animate-float"
            style={{
              width: '100%',
              maxWidth: '400px',
              padding: '28px 24px',
              borderRadius: '28px',
              border: `2px solid ${flaskColor}`,
              boxShadow: `0 20px 50px rgba(0,0,0,0.4), 0 0 30px ${flaskColor}55`,
              textAlign: 'center',
              position: 'relative',
              background: 'linear-gradient(180deg, #0F172A, #080C1A)'
            }}
          >
            {/* Top Official Logo Emblem */}
            <div style={{ position: 'relative', marginBottom: '16px' }}>
              <img
                src="/assets/codexperiment-logo.png"
                alt="CodeXperiment Official Logo"
                style={{
                  width: '140px',
                  height: '140px',
                  objectFit: 'contain',
                  borderRadius: '50%',
                  margin: '0 auto',
                  display: 'block',
                  boxShadow: '0 0 30px rgba(0, 210, 255, 0.6), 0 10px 20px rgba(0,0,0,0.5)',
                  border: '3px solid #00D2FF'
                }}
              />
              <div style={{
                marginTop: '10px',
                fontFamily: 'var(--font-game)',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: '#F8FAFC'
              }}>
                CodeXperiment
              </div>
              <div style={{ fontSize: '0.75rem', color: '#38BDF8', fontWeight: 600 }}>
                Play • Experiment • Code • Level Up
              </div>
            </div>

            {/* Interactive Color Mixing Switcher */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.45)',
              padding: '14px',
              borderRadius: '18px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginBottom: '8px', fontWeight: 600 }}>
                Synthesize Energy Core:
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {[
                  { name: 'Cyan', color: '#00D2FF' },
                  { name: 'Orange', color: '#FF6B35' },
                  { name: 'Gold', color: '#FFD700' },
                  { name: 'Purple', color: '#A855F7' },
                  { name: 'Emerald', color: '#10B981' }
                ].map((item) => (
                  <button
                    key={item.color}
                    onClick={() => {
                      soundFx.playCoin();
                      setFlaskColor(item.color);
                    }}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: item.color,
                      border: flaskColor === item.color ? '3px solid #FFFFFF' : '2px solid transparent',
                      cursor: 'pointer',
                      boxShadow: flaskColor === item.color ? `0 0 12px ${item.color}` : 'none',
                      transition: 'transform 0.15s'
                    }}
                    title={item.name}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={handleStart}
              className="btn-game-primary"
              style={{
                width: '100%',
                marginTop: '16px',
                padding: '12px',
                fontSize: '1rem',
                justifyContent: 'center'
              }}
            >
              <Play size={16} />
              <span>ENTER THE LAB NOW</span>
            </button>
          </div>
        </div>

      </section>

      {/* Feature Cards Grid (Warm/Dark Contrast) */}
      <section style={{ marginTop: '50px', marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ fontSize: '0.82rem', color: '#0284C7', fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            WHY CODEXPERIMENT?
          </span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: '#0F172A', marginTop: '4px' }}>
            Transform Coding From Confusing to Addictive
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '600px', margin: '8px auto 0 auto' }}>
            Built specifically for young minds, beginner learners, and NGO community education programs.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '20px'
        }}>
          {featureCards.map((card, idx) => (
            <div
              key={idx}
              className="glass-panel-dark glass-panel-interactive"
              style={{
                padding: '24px',
                borderRadius: '22px',
                border: `1.5px solid ${card.color}44`,
                boxShadow: `0 8px 24px rgba(0,0,0,0.35), 0 0 15px ${card.glow}`,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                background: `${card.color}22`,
                border: `1.5px solid ${card.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {card.icon}
              </div>
              <h3 style={{ fontSize: '1.2rem', color: '#FFFFFF' }}>
                {card.title}
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#94A3B8', lineHeight: 1.5 }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6-World Curriculum Roadmap */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <span style={{ fontSize: '0.82rem', color: '#EA580C', fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            THE JOURNEY
          </span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', color: '#0F172A', marginTop: '4px' }}>
            From First Tag to Grandmaster Developer
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
          gap: '16px'
        }}>
          {worldRoadmap.map((w) => (
            <div
              key={w.num}
              className="glass-panel-light glass-panel-interactive"
              style={{
                padding: '20px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                borderLeft: `5px solid ${w.color}`
              }}
            >
              <div style={{
                fontSize: '32px',
                width: '56px',
                height: '56px',
                borderRadius: '16px',
                background: `${w.color}15`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {w.icon}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: w.color, textTransform: 'uppercase' }}>
                  WORLD 0{w.num}
                </div>
                <h4 style={{ fontSize: '1.15rem', color: '#0F172A', marginBottom: '2px' }}>
                  {w.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {w.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div className="modal-overlay" onClick={() => setShowHowItWorks(false)}>
          <div 
            className="glass-panel-dark animate-slide-down"
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '90%',
              maxWidth: '560px',
              padding: '30px 24px',
              borderRadius: '28px',
              border: '2px solid var(--neon-cyan)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.8), 0 0 35px rgba(0, 210, 255, 0.4)'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontSize: '36px', marginBottom: '8px' }}>🤖💡</div>
              <h3 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginBottom: '6px' }}>
                How CodeXperiment Works
              </h3>
              <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>
                Dr. Byte's Quick Lab Onboarding Guide
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px' }}>1️⃣</span>
                <div>
                  <h4 style={{ color: '#00D2FF', fontSize: '1rem' }}>Pick a World on the Map</h4>
                  <p style={{ fontSize: '0.85rem', color: '#CBD5E1' }}>Start in HTML Lab and unlock new planets as you earn stars.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px' }}>2️⃣</span>
                <div>
                  <h4 style={{ color: '#FFD700', fontSize: '1rem' }}>Solve Puzzles & Mix Code</h4>
                  <p style={{ fontSize: '0.85rem', color: '#CBD5E1' }}>Complete tag matchers, style potions, and live code experiments.</p>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <span style={{ fontSize: '20px' }}>3️⃣</span>
                <div>
                  <h4 style={{ color: '#10B981', fontSize: '1rem' }}>Level Up & Earn Badges</h4>
                  <p style={{ fontSize: '0.85rem', color: '#CBD5E1' }}>Defeat boss challenges to claim badges and top the weekly ranks!</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowHowItWorks(false);
                handleStart();
              }}
              className="btn-game-primary"
              style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem' }}
            >
              <span>LET'S GO! 🚀</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
