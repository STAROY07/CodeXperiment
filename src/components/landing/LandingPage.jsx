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

export const LandingPage = ({ onStartGame, onOpenAssessment, onOpenHelp, onSelectWorld }) => {
  const { gameState } = useGame();
  const [flaskColor, setFlaskColor] = useState('#00D2FF');

  const handleStart = () => {
    soundFx.playLevelUp();
    onStartGame();
  };

  const completedCount = Object.keys(gameState.completedLevels).length;

  const worldRoadmap = [
    { id: 'world-1', num: 1, title: 'HTML Lab', desc: 'Structure the digital universe with tags, headers & cards', icon: '🧬', color: '#FF6B35' },
    { id: 'world-2', num: 2, title: 'CSS Studio', desc: 'Color mix potions, style buttons & magnetic flexbox', icon: '🎨', color: '#00D2FF' },
    { id: 'world-3', num: 3, title: 'JavaScript Arena', desc: 'Energize functions, variable boosters & clicker reactor', icon: '⚡', color: '#FFD700' },
    { id: 'world-4', num: 4, title: 'Bug Hunter', desc: 'Radar diagnostic scanners & mainframe syntax fixes', icon: '🐞', color: '#FF3366' },
    { id: 'world-5', num: 5, title: 'Web Builder', desc: 'Multi-tab IDE crafting real interactive live web apps', icon: '🚀', color: '#A855F7' },
    { id: 'world-6', num: 6, title: 'Web Master', desc: 'Grandmaster challenge with automated AI code audit', icon: '👑', color: '#10B981' }
  ];

  return (
    <div className="page-container">
      
      {/* Hero Section */}
      <section style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '40px',
        padding: '20px 0 40px 0'
      }}>
        
        {/* Left Column: Headline & Action Buttons */}
        <div style={{ flex: '1 1 500px', maxWidth: '640px' }}>
          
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
            fontSize: 'clamp(2.4rem, 5.5vw, 3.8rem)',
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
            fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
            color: '#0284C7',
            marginBottom: '16px',
            letterSpacing: '0.4px',
            fontWeight: 700
          }}>
            Play. Experiment. Code. Level Up. 🧪
          </p>

          <p style={{
            fontSize: '1.1rem',
            color: '#64748B',
            lineHeight: 1.65,
            marginBottom: '32px'
          }}>
            Step into the cyber laboratory! Learn to build real websites with <strong>HTML, CSS & JavaScript</strong> by solving mini-games, squashing bugs, and creating live projects.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={handleStart}
              className="btn-game-primary"
              style={{ fontSize: '1.15rem', padding: '16px 36px' }}
            >
              <Rocket size={22} />
              <span>START EXPERIMENT 🚀</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                if (onOpenHelp) onOpenHelp();
              }}
              className="btn-game-secondary"
              style={{ fontSize: '1.05rem', padding: '14px 24px' }}
            >
              <HelpCircle size={18} color="#0284C7" />
              <span>HOW IT WORKS</span>
            </button>
          </div>

          {/* Quick Stats Banner */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            marginTop: '36px',
            paddingTop: '24px',
            borderTop: '1.5px solid rgba(15, 23, 42, 0.08)',
            flexWrap: 'wrap'
          }}>
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#0284C7', fontWeight: 800 }}>
                6 WORLDS
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>HTML to Master IDE</div>
            </div>
            <div style={{ width: '1px', height: '32px', background: 'rgba(15, 23, 42, 0.12)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#D97706', fontWeight: 800 }}>
                24+ LABS
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Puzzles & Projects</div>
            </div>
            <div style={{ width: '1px', height: '32px', background: 'rgba(15, 23, 42, 0.12)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#059669', fontWeight: 800 }}>
                100% FREE
              </div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Interactive NGO Mission</div>
            </div>
          </div>

        </div>

        {/* Right Column: Prominent Mascot / Lab Illustration Emblem */}
        <div style={{
          flex: '1 1 380px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div 
            className="glass-panel-dark animate-float"
            style={{
              width: '100%',
              maxWidth: '420px',
              padding: '32px 28px',
              borderRadius: '32px',
              border: `2px solid ${flaskColor}`,
              boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 35px ${flaskColor}55`,
              textAlign: 'center',
              position: 'relative',
              background: 'linear-gradient(180deg, #0F172A, #080C1A)'
            }}
          >
            {/* Top Official Logo Emblem */}
            <div style={{ position: 'relative', marginBottom: '20px' }}>
              <img
                src="/assets/codexperiment-logo.png"
                alt="CodeXperiment Official Logo"
                style={{
                  width: '150px',
                  height: '150px',
                  objectFit: 'contain',
                  borderRadius: '50%',
                  margin: '0 auto',
                  display: 'block',
                  boxShadow: '0 0 30px rgba(0, 210, 255, 0.6), 0 10px 25px rgba(0,0,0,0.5)',
                  border: '3px solid #00D2FF'
                }}
              />
              <div style={{
                marginTop: '14px',
                fontFamily: 'var(--font-game)',
                fontSize: '1.4rem',
                fontWeight: 800,
                color: '#F8FAFC'
              }}>
                CodeXperiment
              </div>
              <div style={{ fontSize: '0.8rem', color: '#38BDF8', fontWeight: 600 }}>
                Play • Experiment • Code • Level Up
              </div>
            </div>

            {/* Interactive Color Mixing Switcher */}
            <div style={{
              background: 'rgba(0, 0, 0, 0.45)',
              padding: '16px',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <div style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '10px', fontWeight: 600 }}>
                Synthesize Energy Core:
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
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
                      width: '34px',
                      height: '34px',
                      borderRadius: '50%',
                      background: item.color,
                      border: flaskColor === item.color ? '3px solid #FFFFFF' : '2px solid transparent',
                      cursor: 'pointer',
                      boxShadow: flaskColor === item.color ? `0 0 14px ${item.color}` : 'none',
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
                marginTop: '20px',
                padding: '14px',
                fontSize: '1.05rem',
                justifyContent: 'center'
              }}
            >
              <Play size={18} />
              <span>ENTER THE LAB NOW</span>
            </button>
          </div>
        </div>

      </section>

      {/* Continue Learning Card (if player has progress) */}
      {completedCount > 0 && (
        <section style={{ marginBottom: '48px' }}>
          <div className="card-cream" style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '20px',
            border: '2px solid #00D2FF',
            background: 'linear-gradient(135deg, #FFFFFF, #F0FDF4)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                width: '54px',
                height: '54px',
                borderRadius: '16px',
                background: '#10B981',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px'
              }}>
                ⭐
              </div>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#0F172A', marginBottom: '2px' }}>
                  Welcome back, {gameState.playerName}!
                </h3>
                <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
                  You have completed <strong>{completedCount} labs</strong> and earned <strong>{gameState.stars} stars</strong>!
                </p>
              </div>
            </div>

            <button
              onClick={handleStart}
              className="btn-game-green"
              style={{ fontSize: '1rem', padding: '12px 24px' }}
            >
              <span>RESUME GAME MAP ➔</span>
            </button>
          </div>
        </section>
      )}

      {/* 6-World Curriculum Preview Cards */}
      <section style={{ marginBottom: '60px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span style={{ fontSize: '0.85rem', color: '#EA580C', fontWeight: 800, letterSpacing: '0.5px', textTransform: 'uppercase' }}>
            THE 6 WORLDS
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', color: '#0F172A', marginTop: '6px' }}>
            From First HTML Tag to Master Web Apps
          </h2>
          <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '620px', margin: '8px auto 0 auto' }}>
            Each world takes you through 4 interactive labs packed with game mechanics, live code previews, and boss milestones.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: '24px'
        }}>
          {worldRoadmap.map((w) => (
            <div
              key={w.id}
              onClick={() => {
                soundFx.playClick();
                if (onSelectWorld) onSelectWorld(w.id);
                else onStartGame();
              }}
              className="card-cream world-card"
              style={{
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                borderLeft: `6px solid ${w.color}`,
                minHeight: '180px'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: w.color, textTransform: 'uppercase' }}>
                    WORLD 0{w.num}
                  </span>
                  <span style={{ fontSize: '28px' }}>{w.icon}</span>
                </div>
                <h3 style={{ fontSize: '1.3rem', color: '#0F172A', marginBottom: '6px' }}>
                  {w.title}
                </h3>
                <p style={{ fontSize: '0.92rem', color: '#64748B', lineHeight: 1.5 }}>
                  {w.desc}
                </p>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '18px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(15, 23, 42, 0.06)'
              }}>
                <span style={{ fontSize: '0.85rem', color: w.color, fontWeight: 700 }}>
                  4 Interactive Labs
                </span>
                <div style={{
                  color: w.color,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontWeight: 800,
                  fontSize: '0.9rem'
                }}>
                  <span>Explore</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
