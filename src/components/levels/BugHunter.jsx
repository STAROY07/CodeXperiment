import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Bug, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Code2, 
  ShieldAlert, 
  Radar, 
  Play,
  Check
} from 'lucide-react';

export const BugHunter = ({ level, onBackToMap }) => {
  const { completeLevel } = useGame();
  const [userCode, setUserCode] = useState(level.brokenCode);
  const [showHints, setShowHints] = useState(false);
  const [scanStatus, setScanStatus] = useState('idle'); // 'idle' | 'scanning' | 'clean' | 'error'
  const [statusMessage, setStatusMessage] = useState(`🚨 Bug Detected: ${level.bugType}`);

  const handleScanAndRun = () => {
    soundFx.playScan();
    setScanStatus('scanning');
    setStatusMessage('Scanning code mainframe for cyber anomalies...');

    setTimeout(() => {
      // Clean whitespace comparison or target solution verification
      const cleanUser = userCode.replace(/\s+/g, ' ').trim();
      const cleanTarget = level.targetSolution.replace(/\s+/g, ' ').trim();

      if (cleanUser === cleanTarget || (level.codeType === 'html' && !cleanUser.includes('<h1>Welcome<h1>') && cleanUser.includes('</h1>'))) {
        soundFx.playSuccess();
        setScanStatus('clean');
        setStatusMessage('🎉 SUCCESS: Bug exterminated! Code mainframe restored to 100% health!');
      } else {
        soundFx.playError();
        setScanStatus('error');
        setStatusMessage(`⚠️ BUG PERSISTS: Check line syntax or use a hint!`);
      }
    }, 800);
  };

  const handleFinish = () => {
    soundFx.playLevelUp();
    completeLevel(level.id, 3, 45, 25, level.badgeUnlocked);
  };

  return (
    <div className="game-container" style={{ maxWidth: '1000px', paddingBottom: '60px' }}>
      
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#E11D48', fontWeight: 800 }}>WORLD 4 • BUG HUNTER 0{level.number}</span>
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

      {/* Radar HUD Banner */}
      <div 
        className="glass-panel-dark" 
        style={{
          padding: '16px 20px',
          borderRadius: '20px',
          border: scanStatus === 'clean' ? '2px solid #10B981' : '2px solid #FF3366',
          boxShadow: scanStatus === 'clean' ? '0 0 25px rgba(16, 185, 129, 0.4)' : '0 0 25px rgba(255, 51, 102, 0.35)',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          marginBottom: '24px',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {scanStatus === 'scanning' && <div className="scan-line" />}

        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '14px',
          background: scanStatus === 'clean' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 51, 102, 0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0
        }}>
          {scanStatus === 'clean' ? <Check size={24} color="#10B981" /> : <Bug size={24} color="#FF3366" />}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '0.75rem', color: scanStatus === 'clean' ? '#10B981' : '#FF3366', fontWeight: 800 }}>
            {scanStatus === 'clean' ? 'MAINFRAME STATUS: CLEAN' : 'RADAR THREAT DETECTED'}
          </div>
          <div style={{ fontSize: '0.95rem', color: '#F8FAFC', fontWeight: 600 }}>
            {statusMessage}
          </div>
        </div>

        <button
          onClick={() => setUserCode(level.brokenCode)}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: '#CBD5E1',
            padding: '6px 12px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            flexShrink: 0
          }}
        >
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
      </div>

      {/* Code Editor & Diagnostic View */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px', marginBottom: '24px' }}>
        
        {/* Editor */}
        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Code2 size={18} color="#FF3366" />
              <span style={{ fontFamily: 'var(--font-game)', fontSize: '1rem', color: '#FF3366' }}>
                Fix The Bug Below:
              </span>
            </div>
            <span style={{ fontSize: '0.75rem', color: '#94A3B8', textTransform: 'uppercase' }}>
              {level.codeType}
            </span>
          </div>

          <textarea
            className="code-area"
            rows={8}
            value={userCode}
            onChange={(e) => setUserCode(e.target.value)}
            style={{ minHeight: '160px', width: '100%', marginBottom: '14px' }}
          />

          <button
            onClick={handleScanAndRun}
            className="btn-game-primary"
            style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, #FF3366, #E11D48)' }}
          >
            <Radar size={18} />
            <span>SCAN & TEST FIX 🔍</span>
          </button>
        </div>

        {/* Live Preview / Diagnostic Output */}
        <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 800, marginBottom: '10px' }}>
            DIAGNOSTIC VISUAL RENDERER:
          </div>

          <div style={{
            flex: 1,
            background: '#040711',
            borderRadius: '12px',
            border: '1px solid #1E293B',
            padding: '16px',
            color: '#F8FAFC',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            minHeight: '160px'
          }}>
            {scanStatus === 'clean' ? (
              <div style={{ animation: 'float 3s ease-in-out infinite' }}>
                <div style={{ fontSize: '44px', marginBottom: '8px' }}>🚀✨</div>
                <h4 style={{ color: '#10B981', fontSize: '1.2rem', marginBottom: '4px' }}>Bug Neutralized!</h4>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>The program executes cleanly without errors.</p>
              </div>
            ) : (
              <div>
                <div style={{ fontSize: '40px', marginBottom: '8px' }}>🐞⚡</div>
                <h4 style={{ color: '#FF3366', fontSize: '1.1rem', marginBottom: '4px' }}>System Alert</h4>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                  {level.mascotTip}
                </p>
              </div>
            )}
          </div>

          {scanStatus === 'clean' && (
            <button
              onClick={handleFinish}
              className="btn-game-green"
              style={{ marginTop: '14px', width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}
            >
              <span>CLAIM BOUNTY & REWARDS 🪙</span>
              <ArrowRight size={20} />
            </button>
          )}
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
