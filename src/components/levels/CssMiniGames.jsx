import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Palette, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Sliders, 
  Code2, 
  Sparkles,
  Layers
} from 'lucide-react';

export const CssMiniGames = ({ level, onBackToMap }) => {
  const { completeLevel } = useGame();

  if (level.id === 'w2-l1') {
    return <ColorLabGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  if (level.id === 'w2-l2') {
    return <StyleButtonGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  if (level.id === 'w2-l3') {
    return <FlexboxPuzzleGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }
  return <CssBossGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
};

// ------------------------------------------------------------
// 1. Color Lab Beakers Sub-Component
// ------------------------------------------------------------
const ColorLabGame = ({ level, onBackToMap, onComplete }) => {
  const [liquidColor, setLiquidColor] = useState('#00D2FF');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [glowIntensity, setGlowIntensity] = useState(20);
  const [showHints, setShowHints] = useState(false);

  const colors = [
    { name: 'Neon Cyan', hex: '#00D2FF' },
    { name: 'Laser Pink', hex: '#FF3366' },
    { name: 'Solar Gold', hex: '#FFD700' },
    { name: 'Emerald Green', hex: '#10B981' },
    { name: 'Hyper Purple', hex: '#A855F7' }
  ];

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 25, 15);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#0284C7', fontWeight: 800 }}>WORLD 2 • LAB 01</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>
            Exit Lab
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '20px'
      }}>
        
        {/* CSS Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '14px' }}>
              🧪 CSS Potion Mixing Chamber
            </h3>

            {/* Background Color Swatches */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '8px' }}>
                Property: <code style={{ color: '#00D2FF' }}>background-color</code>
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {colors.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      soundFx.playCoin();
                      setLiquidColor(c.hex);
                    }}
                    style={{
                      background: c.hex,
                      border: liquidColor === c.hex ? '3px solid #FFFFFF' : 'none',
                      color: '#000000',
                      padding: '8px 12px',
                      borderRadius: '12px',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      cursor: 'pointer',
                      transform: liquidColor === c.hex ? 'scale(1.08)' : 'scale(1)',
                      boxShadow: liquidColor === c.hex ? `0 0 12px ${c.hex}` : 'none'
                    }}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Glow Slider */}
            <div>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                Property: <code style={{ color: '#00D2FF' }}>box-shadow (Glow: {glowIntensity}px)</code>
              </label>
              <input 
                type="range" 
                min="5" 
                max="50" 
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#00D2FF' }}
              />
            </div>

          </div>

          {/* Generated CSS Block */}
          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <div style={{ fontSize: '0.8rem', color: '#00D2FF', fontWeight: 800, marginBottom: '8px' }}>
              APPLIED CSS RULESET:
            </div>
            <pre style={{
              fontFamily: 'var(--font-code)',
              fontSize: '0.85rem',
              color: '#38BDF8',
              background: '#040711',
              padding: '12px',
              borderRadius: '10px',
              lineHeight: 1.5,
              overflowX: 'auto',
              maxWidth: '100%'
            }}>
{`.beaker-potion {
  background-color: ${liquidColor};
  box-shadow: 0 0 ${glowIntensity}px ${liquidColor};
}`}
            </pre>
          </div>

        </div>

        {/* Live Beaker Visual Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel-dark" style={{
            padding: '30px 20px',
            borderRadius: '24px',
            textAlign: 'center',
            minHeight: '260px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 210, 255, 0.1), rgba(15, 23, 42, 0.95))'
          }}>
            <div 
              style={{
                width: '120px',
                height: '140px',
                borderRadius: '0 0 40px 40px',
                border: '4px solid #FFFFFF',
                borderTop: 'none',
                background: liquidColor,
                boxShadow: `0 0 ${glowIntensity}px ${liquidColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 900,
                color: '#000000',
                transition: 'all 0.3s ease'
              }}
            >
              🧪
            </div>

            <p style={{ marginTop: '16px', color: '#94A3B8', fontSize: '0.85rem' }}>
              Glowing Cyber-Potion synthesized with CSS properties!
            </p>
          </div>

          <button
            onClick={handleFinish}
            className="btn-game-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}
          >
            <span>SYNTHESIS COMPLETE! 🚀</span>
            <ArrowRight size={20} />
          </button>

        </div>

      </div>

      <HintModal 
        levelId={level.id}
        hints={level.hints}
        isOpen={showHints}
        onClose={() => setShowHints(false)}
      />

    </div>
  );
};

// ------------------------------------------------------------
// 2. Style It Power Button Makeover
// ------------------------------------------------------------
const StyleButtonGame = ({ level, onBackToMap, onComplete }) => {
  const [borderRadius, setBorderRadius] = useState(25);
  const [paddingX, setPaddingX] = useState(30);
  const [fontSize, setFontSize] = useState(18);
  const [showHints, setShowHints] = useState(false);

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 30, 20);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#0284C7', fontWeight: 800 }}>WORLD 2 • LAB 02</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>
            Exit Lab
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        
        {/* Sliders */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '14px' }}>
              🎛️ Button Styling Controls
            </h3>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                <code>border-radius: {borderRadius}px;</code> (Corner Curvature)
              </label>
              <input 
                type="range" 
                min="0" 
                max="40" 
                value={borderRadius} 
                onChange={(e) => setBorderRadius(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#00D2FF' }}
              />
            </div>

            <div style={{ marginBottom: '14px' }}>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                <code>padding: 12px {paddingX}px;</code> (Button Breathing Space)
              </label>
              <input 
                type="range" 
                min="10" 
                max="50" 
                value={paddingX} 
                onChange={(e) => setPaddingX(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#00D2FF' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '4px' }}>
                <code>font-size: {fontSize}px;</code> (Text Magnitude)
              </label>
              <input 
                type="range" 
                min="12" 
                max="26" 
                value={fontSize} 
                onChange={(e) => setFontSize(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#00D2FF' }}
              />
            </div>

          </div>

          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{
              fontFamily: 'var(--font-code)',
              fontSize: '0.85rem',
              color: '#38BDF8',
              background: '#040711',
              padding: '12px',
              borderRadius: '10px',
              overflowX: 'auto',
              maxWidth: '100%'
            }}>
{`.power-button {
  border-radius: ${borderRadius}px;
  padding: 12px ${paddingX}px;
  font-size: ${fontSize}px;
  background: linear-gradient(135deg, #00D2FF, #0284C7);
  box-shadow: 0 0 20px rgba(0, 210, 255, 0.5);
}`}
            </pre>
          </div>

        </div>

        {/* Live Button View */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel-dark" style={{
            padding: '50px 20px',
            borderRadius: '24px',
            textAlign: 'center',
            minHeight: '260px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle at 50% 50%, rgba(0, 210, 255, 0.15), rgba(15, 23, 42, 0.95))'
          }}>
            <button
              onClick={() => {
                soundFx.playCoin();
                alert('⚡ MEGA POWER ACTIVATED!');
              }}
              style={{
                borderRadius: `${borderRadius}px`,
                padding: `12px ${paddingX}px`,
                fontSize: `${fontSize}px`,
                background: 'linear-gradient(135deg, #00D2FF, #0284C7)',
                color: '#04101E',
                fontFamily: 'var(--font-game)',
                fontWeight: 800,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 0 25px rgba(0, 210, 255, 0.6), 0 6px 0 #0369A1',
                transition: 'all 0.15s ease'
              }}
            >
              LAUNCH THRUSTER 🚀
            </button>
          </div>

          <button
            onClick={handleFinish}
            className="btn-game-green"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}
          >
            <span>CONFIRM BUTTON STYLING 🎨</span>
            <ArrowRight size={20} />
          </button>

        </div>

      </div>

      <HintModal 
        levelId={level.id}
        hints={level.hints}
        isOpen={showHints}
        onClose={() => setShowHints(false)}
      />

    </div>
  );
};

// ------------------------------------------------------------
// 3. Flexbox Layout Puzzle Sub-Component
// ------------------------------------------------------------
const FlexboxPuzzleGame = ({ level, onBackToMap, onComplete }) => {
  const [justify, setJustify] = useState('flex-start');
  const [align, setAlign] = useState('flex-start');
  const [showHints, setShowHints] = useState(false);

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 35, 20);
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#0284C7', fontWeight: 800 }}>WORLD 2 • LAB 03</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>
            Exit Lab
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        
        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '14px' }}>
              ⚡ Magnetic Alignment Controls
            </h3>

            <div style={{ marginBottom: '16px' }}>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                <code>justify-content:</code> (Horizontal Alignment)
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['flex-start', 'center', 'space-between', 'space-around'].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      soundFx.playClick();
                      setJustify(val);
                    }}
                    style={{
                      background: justify === val ? '#00D2FF' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      color: justify === val ? '#000000' : '#FFFFFF',
                      padding: '6px 12px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
                <code>align-items:</code> (Vertical Alignment)
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {['flex-start', 'center', 'flex-end'].map((val) => (
                  <button
                    key={val}
                    onClick={() => {
                      soundFx.playClick();
                      setAlign(val);
                    }}
                    style={{
                      background: align === val ? '#00D2FF' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      color: align === val ? '#000000' : '#FFFFFF',
                      padding: '6px 12px',
                      borderRadius: '10px',
                      fontSize: '0.78rem',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>

          </div>

          <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '16px' }}>
            <pre style={{
              fontFamily: 'var(--font-code)',
              fontSize: '0.85rem',
              color: '#38BDF8',
              background: '#040711',
              padding: '12px',
              borderRadius: '10px',
              overflowX: 'auto',
              maxWidth: '100%'
            }}>
{`.power-grid {
  display: flex;
  justify-content: ${justify};
  align-items: ${align};
}`}
            </pre>
          </div>

        </div>

        {/* Live Chamber View */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div 
            className="glass-panel-dark" 
            style={{
              padding: '20px',
              borderRadius: '24px',
              minHeight: '260px',
              display: 'flex',
              justifyContent: justify,
              alignItems: align,
              background: 'rgba(5, 10, 25, 0.95)',
              border: '2px dashed #00D2FF',
              transition: 'all 0.3s ease',
              flexWrap: 'wrap',
              gap: '8px'
            }}
          >
            <div style={{ background: '#FF6B35', padding: '12px 14px', borderRadius: '12px', color: '#FFFFFF', fontWeight: 'bold', fontSize: '0.85rem' }}>
              🔋 Battery 1
            </div>
            <div style={{ background: '#FFD700', padding: '12px 14px', borderRadius: '12px', color: '#000000', fontWeight: 'bold', fontSize: '0.85rem' }}>
              🔋 Battery 2
            </div>
            <div style={{ background: '#10B981', padding: '12px 14px', borderRadius: '12px', color: '#FFFFFF', fontWeight: 'bold', fontSize: '0.85rem' }}>
              🔋 Battery 3
            </div>
          </div>

          <button
            onClick={handleFinish}
            className="btn-game-green"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}
          >
            <span>LOCK MAGNETIC GRID ⚡</span>
            <ArrowRight size={20} />
          </button>

        </div>

      </div>

      <HintModal 
        levelId={level.id}
        hints={level.hints}
        isOpen={showHints}
        onClose={() => setShowHints(false)}
      />

    </div>
  );
};

// ------------------------------------------------------------
// 4. CSS Boss Game Sub-Component
// ------------------------------------------------------------
const CssBossGame = ({ level, onBackToMap, onComplete }) => {
  const [cardRadius, setCardRadius] = useState(20);
  const [glowColor, setGlowColor] = useState('#00D2FF');
  const [showHints, setShowHints] = useState(false);

  const handleFinish = () => {
    soundFx.playLevelUp();
    onComplete(level.id, 3, 50, 30, 'badge-css-artist');
  };

  return (
    <div className="game-container" style={{ maxWidth: '960px', paddingBottom: '60px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#0284C7', fontWeight: 800 }}>👑 WORLD 2 BOSS LEVEL</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 16px', color: '#D97706' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 16px' }}>
            Exit Lab
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px' }}>
        <div className="glass-panel-dark" style={{ padding: '24px', borderRadius: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#00D2FF', marginBottom: '14px' }}>
            🎨 Boss Stylist Config
          </h3>
          <div style={{ marginBottom: '16px' }}>
            <label style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'block', marginBottom: '6px' }}>
              Aura Glow Color:
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {['#00D2FF', '#A855F7', '#FF3366', '#FFD700'].map((color) => (
                <button
                  key={color}
                  onClick={() => {
                    soundFx.playClick();
                    setGlowColor(color);
                  }}
                  style={{
                    background: color,
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: glowColor === color ? '3px solid #FFFFFF' : 'none',
                    cursor: 'pointer',
                    boxShadow: glowColor === color ? `0 0 12px ${color}` : 'none'
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div 
            className="glass-panel-dark"
            style={{
              padding: '30px',
              borderRadius: `${cardRadius}px`,
              border: `2px solid ${glowColor}`,
              boxShadow: `0 0 35px ${glowColor}66`,
              textAlign: 'center',
              background: 'linear-gradient(135deg, #090D1A, #151C38)'
            }}
          >
            <span style={{ fontSize: '40px' }}>👑</span>
            <h2 style={{ fontSize: '1.6rem', color: '#FFFFFF', marginTop: '10px' }}>Cyberpunk VIP</h2>
            <p style={{ color: glowColor, fontWeight: 700 }}>Master CSS Alchemist</p>
          </div>

          <button onClick={handleFinish} className="btn-game-primary" style={{ justifyContent: 'center', fontSize: '1.15rem' }}>
            <span>CLAIM CSS ARTIST BADGE 🎨</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};
