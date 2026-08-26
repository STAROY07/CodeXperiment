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
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#ffd700', fontWeight: 800 }}>WORLD 3 • LAB 01</span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#ffd700' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#ffd700', marginBottom: '14px' }}>
              📦 Variable Storage Inspector
            </h3>
            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Change Booster Multiplier:
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[5, 10, 25, 50].map((num) => (
                  <button
                    key={num}
                    onClick={() => {
                      soundFx.playClick();
                      setMultiplier(num);
                    }}
                    style={{
                      background: multiplier === num ? '#ffd700' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      color: multiplier === num ? '#000000' : '#ffffff',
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

          <div className="glass-panel" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#ffd700', background: '#040711', padding: '12px', borderRadius: '10px' }}>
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
          <div className="glass-panel" style={{ padding: '36px 20px', borderRadius: '24px', textAlign: 'center', background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15), rgba(15, 23, 42, 0.95))' }}>
            <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '8px' }}>Current Energy Value</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '3rem', color: '#ffd700', fontWeight: 900, marginBottom: '20px' }}>
              ⚡ {energy} MW
            </div>
            <button onClick={handleCharge} className="btn-game-primary" style={{ padding: '12px 30px', fontSize: '1.1rem', margin: 'auto' }}>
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
  const [showHints, setShowHints] = useState(false);

  const toggleShield = () => {
    soundFx.playSuccess();
    setShieldActive(!shieldActive);
  };

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 35, 20);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#ffd700', fontWeight: 800 }}>WORLD 3 • LAB 02</span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#ffd700' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '20px', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#ffd700', marginBottom: '14px' }}>
            📜 Function Spellbook
          </h3>
          <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#ffd700', background: '#040711', padding: '14px', borderRadius: '12px' }}>
{`function activateLaserShield() {
  let status = "${shieldActive ? 'SHIELD ONLINE' : 'SHIELD OFFLINE'}";
  return status;
}

// Call the function on button press!`}
          </pre>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '36px 20px', borderRadius: '24px', textAlign: 'center', border: shieldActive ? '2px solid #10b981' : '2px solid #ef4444' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>{shieldActive ? '🛡️✨' : '⚠️'}</div>
            <h3 style={{ fontSize: '1.4rem', color: shieldActive ? '#10b981' : '#ef4444' }}>
              {shieldActive ? 'LASER DEFENSE SHIELD: ACTIVE' : 'SHIELD DEACTIVATED'}
            </h3>
            <button onClick={toggleShield} className="btn-game-orange" style={{ marginTop: '20px' }}>
              EXECUTE FUNCTION ⚡
            </button>
          </div>

          <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>FUNCTION VERIFIED 🚀</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};

// ------------------------------------------------------------
// 3. JavaScript Event Listeners
// ------------------------------------------------------------
const JsEventsGame = ({ level, onBackToMap, onComplete }) => {
  const [eventCount, setEventCount] = useState(0);
  const [lastEvent, setLastEvent] = useState('none');
  const [showHints, setShowHints] = useState(false);

  const handleTrigger = (eventType) => {
    soundFx.playCoin();
    setLastEvent(eventType);
    setEventCount(prev => prev + 1);
  };

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 40, 25);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#ffd700', fontWeight: 800 }}>WORLD 3 • LAB 03</span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#ffd700' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '20px', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#ffd700', marginBottom: '14px' }}>
            🎯 Event Listener Radar
          </h3>
          <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#ffd700', background: '#040711', padding: '14px', borderRadius: '12px' }}>
{`const btn = document.getElementById("pad");

btn.addEventListener("click", () => {
  console.log("CLICK EVENT DETECTED!");
});

btn.addEventListener("mouseenter", () => {
  console.log("HOVER EVENT DETECTED!");
});`}
          </pre>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div 
            className="glass-panel" 
            onMouseEnter={() => handleTrigger('mouseenter (Hover)')}
            onClick={() => handleTrigger('click (Direct Tap)')}
            style={{
              padding: '40px 20px',
              borderRadius: '24px',
              textAlign: 'center',
              cursor: 'pointer',
              border: '2px solid #ffd700',
              boxShadow: '0 0 25px rgba(255, 215, 0, 0.3)'
            }}
          >
            <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>Interactive Touchpad</div>
            <div style={{ fontSize: '1.3rem', color: '#ffd700', fontWeight: 800, margin: '10px 0' }}>
              Last Event: {lastEvent}
            </div>
            <div style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
              Total Triggers: {eventCount}
            </div>
          </div>

          <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>EVENTS MASTERED 🚀</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};

// ------------------------------------------------------------
// 4. JS Boss: Clicker Reactor Mini-Game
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
    onComplete(level.id, 3, 60, 35, 'badge-js-ninja');
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#ffd700', fontWeight: 800 }}>👑 WORLD 3 BOSS LEVEL</span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff' }}>{level.title}</h2>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#ffd700' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>Exit Lab</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#ffd700', marginBottom: '12px' }}>
            ⚡ Game Code Sandbox
          </h3>
          <pre style={{ fontFamily: 'var(--font-code)', fontSize: '0.85rem', color: '#ffd700', background: '#040711', padding: '14px', borderRadius: '12px' }}>
{`let energyScore = ${score};

function generatePower() {
  energyScore++;
  updateScoreboard();
  if (energyScore >= 10) {
    unlockAchievement("JS NINJA");
  }
}`}
          </pre>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="glass-panel" style={{ padding: '36px 20px', borderRadius: '24px', textAlign: 'center' }}>
            <div style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>Reactor Output Target: 10 MW</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '3rem', color: '#ffd700', fontWeight: 900, margin: '10px 0' }}>
              ⚡ {score} / 10 MW
            </div>
            <button onClick={handleClick} className="btn-game-orange" style={{ fontSize: '1.2rem', padding: '14px 30px' }}>
              CLICK REACTOR CORE ⚛️
            </button>
          </div>

          {score >= 10 && (
            <button onClick={handleFinish} className="btn-game-green" style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}>
              <span>CLAIM JS NINJA BADGE 🎖️</span>
              <ArrowRight size={20} />
            </button>
          )}
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};
