import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Zap, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  Code2, 
  Play, 
  Flame,
  Shield,
  MousePointer
} from 'lucide-react';

export const JsMiniGames = ({ level, onBackToMap }) => {
  const { completeLevel } = useGame();

  if (level.id === 'w3-l1') {
    return <JsVariablesGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  if (level.id === 'w3-l2') {
    return <JsFunctionsGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  if (level.id === 'w3-l3') {
    return <JsEventsGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  return <JsBossClickerGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
};

// ------------------------------------------------------------
// 1. JavaScript Variables & Magic Button
// ------------------------------------------------------------
const JsVariablesGame = ({ level, onBackToMap, onComplete }) => {
  const [energy, setEnergy] = useState(100);
  const [multiplier, setMultiplier] = useState(10);
  const [showHints, setShowHints] = useState(false);

  const handleCharge = () => {
    soundFx.playCoin();
    setEnergy(prev => prev + multiplier);
  };

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 30, 20);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#D97706', fontWeight: 800 }}>WORLD 3 • LAB 01</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#FFD700', marginBottom: '14px' }}>
              📦 Variable Storage Inspector
            </h3>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                Change Booster Multiplier:
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {[5, 10, 25, 50].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      soundFx.playClick();
                      setMultiplier(num);
                    }}
                    style={{
                      background: multiplier === num ? '#FFD700' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      color: multiplier === num ? '#000000' : '#FFFFFF',
                      padding: '6px 14px',
                      borderRadius: '10px',
                      fontWeight: 800,
                      cursor: 'pointer'
                    }}
                  >
                    +{num}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#FFD700', background: '#040711', padding: '12px', borderRadius: '10px', overflowX: 'auto', maxWidth: '100%' }}>
{`// Storing data in variables
let energy = ${energy};
let powerBoost = ${multiplier};

function boostCore() {
  energy = energy + powerBoost;
}`}
            </pre>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{ padding: '36px 20px', borderRadius: '24px', textAlign: 'center', background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15), rgba(15, 23, 42, 0.95))' }}>
            <div style={{ fontSize: '1.1rem', color: '#94A3B8', marginBottom: '8px' }}>Current Energy Value</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: 'clamp(2.2rem, 6vw, 3rem)', color: '#FFD700', fontWeight: 900, marginBottom: '20px' }}>
              ⚡ {energy} MW
            </div>
            <button onClick={handleCharge} className="btn-game-primary" style={{ padding: '12px 30px', fontSize: '1rem', margin: 'auto' }}>
              CLICK TO BOOST ( +{multiplier} ) 🚀
            </button>
          </div>

          <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>COMPLETE EXPERIMENT 🏆</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};

// ------------------------------------------------------------
// 2. JavaScript Functions Spellbook
// ------------------------------------------------------------
const JsFunctionsGame = ({ level, onBackToMap, onComplete }) => {
  const [shieldActive, setShieldActive] = useState(false);
  const [shieldLevel, setShieldLevel] = useState(1);
  const [showHints, setShowHints] = useState(false);

  const handleCastSpell = () => {
    soundFx.playSuccess();
    setShieldActive(true);
    setShieldLevel(prev => Math.min(prev + 1, 5));
  };

  const handleFinish = () => {
    soundFx.playLevelUp();
    onComplete(level.id, 3, 35, 20);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#D97706', fontWeight: 800 }}>WORLD 3 • LAB 02</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '10px' }}>
              📜 The Function Spell Recipe
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.4 }}>
              A function bundles code instructions so you can trigger them anytime with a single call!
            </p>
          </div>

          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#38BDF8', background: '#040711', padding: '12px', borderRadius: '10px', overflowX: 'auto', maxWidth: '100%' }}>
{`function activateQuantumShield() {
  shield.status = "ONLINE";
  shield.power = ${shieldLevel * 20}%;
}`}
            </pre>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{
            padding: '30px',
            borderRadius: '24px',
            textAlign: 'center',
            minHeight: '240px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            border: shieldActive ? '2px solid #00D2FF' : '2px dashed #475569',
            boxShadow: shieldActive ? '0 0 30px rgba(0, 210, 255, 0.4)' : 'none'
          }}>
            <Shield size={64} color={shieldActive ? '#00D2FF' : '#64748B'} />
            <h3 style={{ color: shieldActive ? '#00D2FF' : '#94A3B8', marginTop: '12px' }}>
              {shieldActive ? `🛡️ SHIELD ONLINE (LEVEL ${shieldLevel})` : '🛡️ SHIELD INACTIVE'}
            </h3>
            <button onClick={handleCastSpell} className="btn-game-primary" style={{ marginTop: '16px' }}>
              CALL FUNCTION activateQuantumShield() ⚡
            </button>
          </div>

          <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>LOCK SPELLBOOK RECIPIE 📖</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};

// ------------------------------------------------------------
// 3. JavaScript Event Listeners & Reactions
// ------------------------------------------------------------
const JsEventsGame = ({ level, onBackToMap, onComplete }) => {
  const [eventTriggered, setEventTriggered] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showHints, setShowHints] = useState(false);

  const handleClick = () => {
    soundFx.playCoin();
    setClickCount(prev => prev + 1);
    setEventTriggered(true);
  };

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 40, 25);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#D97706', fontWeight: 800 }}>WORLD 3 • LAB 03</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#10B981', marginBottom: '10px' }}>
              📡 DOM Event Listener Hook
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
              Event listeners constantly listen for user clicks, keypresses, or touch gestures.
            </p>
          </div>

          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#10B981', background: '#040711', padding: '12px', borderRadius: '10px', overflowX: 'auto', maxWidth: '100%' }}>
{`const trigger = document.getElementById("radar-btn");

trigger.addEventListener("click", () => {
  reaction.status = "TRIGGERED";
  totalClicks = ${clickCount};
});`}
            </pre>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel-dark" style={{
            padding: '30px',
            borderRadius: '24px',
            textAlign: 'center',
            minHeight: '240px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: eventTriggered ? 'radial-gradient(circle, rgba(16, 185, 129, 0.2), rgba(15, 23, 42, 0.95))' : 'rgba(15, 23, 42, 0.85)'
          }}>
            <MousePointer size={48} color={eventTriggered ? '#10B981' : '#64748B'} />
            <h3 style={{ color: eventTriggered ? '#10B981' : '#94A3B8', marginTop: '12px' }}>
              {eventTriggered ? `⚡ EVENT DETECTED: ${clickCount} CLICKS` : 'WAITING FOR EVENT...'}
            </h3>
            <button onClick={handleClick} className="btn-game-orange" style={{ marginTop: '16px' }}>
              TRIGGER CLICK EVENT 💥
            </button>
          </div>

          <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>CONFIRM EVENT HANDLER 🚀</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};

// ------------------------------------------------------------
// 4. JS Boss: Reactor Clicker Game
// ------------------------------------------------------------
const JsBossClickerGame = ({ level, onBackToMap, onComplete }) => {
  const [score, setScore] = useState(0);
  const [showHints, setShowHints] = useState(false);

  const handleClick = () => {
    soundFx.playCoin();
    setScore(prev => prev + 1);
  };

  const handleFinish = () => {
    soundFx.playLevelUp();
    onComplete(level.id, 3, 60, 30, 'badge-js-ninja');
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#D97706', fontWeight: 800 }}>👑 WORLD 3 BOSS LEVEL</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div className="glass-panel-dark" style={{
        padding: '36px 20px',
        borderRadius: '28px',
        textAlign: 'center',
        background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15), rgba(15, 23, 42, 0.98))',
        border: '2px solid #FFD700',
        boxShadow: '0 0 35px rgba(255, 215, 0, 0.3)'
      }}>
        <h3 style={{ fontSize: '1.4rem', color: '#FFFFFF', marginBottom: '8px' }}>
          ⚛️ The Quantum Reactor Core
        </h3>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginBottom: '20px' }}>
          Click the reactor 10 times to reach 100% core synchronization!
        </p>

        <div style={{ fontFamily: 'var(--font-game)', fontSize: 'clamp(2.5rem, 6vw, 3.5rem)', color: '#FFD700', fontWeight: 900, marginBottom: '20px' }}>
          {score} / 10 Pulses
        </div>

        <button
          onClick={handleClick}
          className="btn-game-orange"
          style={{ padding: '16px 36px', fontSize: '1.25rem', marginBottom: '20px' }}
        >
          ⚡ PULSE REACTOR
        </button>

        {score >= 10 && (
          <div>
            <div style={{ color: '#10B981', fontWeight: 800, fontSize: '1.2rem', marginBottom: '14px' }}>
              🎉 MAXIMUM CRITICAL MASS ACHIEVED!
            </div>
            <button onClick={handleFinish} className="btn-game-green" style={{ padding: '12px 32px', fontSize: '1.15rem' }}>
              <span>CLAIM JS NINJA BADGE 🏆</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};
