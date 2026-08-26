import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Crown, 
  Code2, 
  Eye, 
  Play, 
  Lightbulb, 
  CheckCircle2, 
  RotateCcw, 
  Sparkles, 
  Layers, 
  ArrowRight 
} from 'lucide-react';

export const WebMaster = ({ level, onBackToMap }) => {
  const { completeLevel } = useGame();

  const [activeTab, setActiveTab] = useState('html');
  const [showReference, setShowReference] = useState(false);
  const [htmlCode, setHtmlCode] = useState(
`<div class="ticket">\n  <div class="badge">VIP ACCESS</div>\n  <h2>CYBER-CON 2099</h2>\n  <p>Commander: <strong>Alex Starling</strong></p>\n  <div class="pass-code">CODE: #994-CYBER</div>\n  <button id="claim-btn">CLAIM TICKET (5 Left)</button>\n</div>`
  );
  const [cssCode, setCssCode] = useState(
`.ticket {\n  background: #020617;\n  border: 2px dashed #10b981;\n  padding: 24px;\n  border-radius: 16px;\n  color: white;\n  max-width: 300px;\n  margin: auto;\n  text-align: center;\n  box-shadow: 0 0 25px rgba(16, 185, 129, 0.3);\n}\n.badge {\n  background: #10b981;\n  color: #020617;\n  font-weight: 900;\n  padding: 4px 12px;\n  display: inline-block;\n  border-radius: 20px;\n  font-size: 12px;\n}\n#claim-btn {\n  margin-top: 15px;\n  background: #10b981;\n  border: none;\n  color: #020617;\n  padding: 10px 20px;\n  font-weight: bold;\n  border-radius: 8px;\n  cursor: pointer;\n}`
  );
  const [jsCode, setJsCode] = useState(
`let tickets = 5;\nconst btn = document.getElementById("claim-btn");\nif (btn) {\n  btn.addEventListener("click", () => {\n    if (tickets > 0) {\n      tickets--;\n      btn.textContent = tickets > 0 ? \`CLAIM TICKET (\${tickets} Left)\` : "SOLD OUT!";\n    }\n  });\n}`
  );
  const [gradeResult, setGradeResult] = useState(null);
  const [showHints, setShowHints] = useState(false);

  const previewDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; padding: 20px; font-family: -apple-system, sans-serif; background: #080c1a; display: flex; align-items: center; justify-content: center; min-height: 100vh; }
          ${cssCode}
        </style>
      </head>
      <body>
        ${htmlCode}
        <script>
          try {
            ${jsCode}
          } catch(e) {
            console.error(e);
          }
        </script>
      </body>
    </html>
  `;

  const runAutomatedGrader = () => {
    soundFx.playScan();
    let totalScore = 0;
    const criteriaResults = (level.gradingCriteria || []).map(criterion => {
      const passed = criterion.test ? criterion.test(htmlCode, cssCode, jsCode) : true;
      if (passed) totalScore += criterion.weight;
      return { ...criterion, passed };
    });

    setGradeResult({
      score: totalScore,
      passedAll: totalScore >= 70,
      breakdown: criteriaResults
    });

    if (totalScore >= 70) {
      soundFx.playSuccess();
    } else {
      soundFx.playError();
    }
  };

  const handleFinish = () => {
    soundFx.playLevelUp();
    completeLevel(level.id, 3, 100, 50, level.badgeUnlocked);
  };

  return (
    <div className="game-container" style={{ maxWidth: '1240px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#10b981', fontWeight: 800 }}>👑 WORLD 6 • GRANDMASTER LEVEL</span>
          <h2 style={{ fontSize: '1.8rem', color: '#ffffff' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setShowReference(!showReference)}
            className="btn-game-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem', color: '#10b981' }}
          >
            <Layers size={16} />
            <span>{showReference ? 'Hide Target Design' : 'View Target Goal 🎯'}</span>
          </button>

          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 14px', color: '#ffd700', fontSize: '0.85rem' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>

          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            Exit
          </button>
        </div>
      </div>

      {/* Target Reference Info Box */}
      {showReference && (
        <div className="glass-panel" style={{
          padding: '16px 20px',
          borderRadius: '18px',
          marginBottom: '16px',
          border: '1.5px solid #10b981',
          background: 'rgba(16, 185, 129, 0.1)'
        }}>
          <h4 style={{ color: '#10b981', fontSize: '1rem', marginBottom: '4px' }}>🎯 Target Specification:</h4>
          <p style={{ fontSize: '0.9rem', color: '#f8fafc' }}>{level.targetDescription}</p>
        </div>
      )}

      {/* Main Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '20px', marginBottom: '20px' }}>
        
        {/* Editor */}
        <div className="glass-panel" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', borderBottom: '1px solid var(--border-glass)', paddingBottom: '10px' }}>
            <button
              onClick={() => setActiveTab('html')}
              style={{
                background: activeTab === 'html' ? '#ff6b35' : 'rgba(255,255,255,0.06)',
                color: '#ffffff',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              HTML
            </button>
            <button
              onClick={() => setActiveTab('css')}
              style={{
                background: activeTab === 'css' ? '#00d2ff' : 'rgba(255,255,255,0.06)',
                color: activeTab === 'css' ? '#000000' : '#ffffff',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              CSS
            </button>
            <button
              onClick={() => setActiveTab('js')}
              style={{
                background: activeTab === 'js' ? '#ffd700' : 'rgba(255,255,255,0.06)',
                color: '#000000',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 800,
                cursor: 'pointer'
              }}
            >
              JS
            </button>
          </div>

          {activeTab === 'html' && (
            <textarea
              className="code-area"
              rows={12}
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              style={{ minHeight: '300px' }}
            />
          )}

          {activeTab === 'css' && (
            <textarea
              className="code-area"
              rows={12}
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              style={{ minHeight: '300px' }}
            />
          )}

          {activeTab === 'js' && (
            <textarea
              className="code-area"
              rows={12}
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              style={{ minHeight: '300px' }}
            />
          )}

          <button
            onClick={runAutomatedGrader}
            className="btn-game-primary"
            style={{
              marginTop: '12px',
              justifyContent: 'center',
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 6px 0 #047857'
            }}
          >
            <Play size={18} />
            <span>RUN AUTO-GRADER INSPECTION 📊</span>
          </button>
        </div>

        {/* Live Preview & Grader Output */}
        <div className="glass-panel" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 800, marginBottom: '10px' }}>
            INDEPENDENT LIVE PREVIEW:
          </div>

          <div style={{ flex: 1, minHeight: '260px', borderRadius: '12px', overflow: 'hidden', border: '2px solid #334155' }}>
            <iframe
              title="Master Live Preview"
              srcDoc={previewDoc}
              style={{ width: '100%', height: '100%', minHeight: '260px', border: 'none' }}
              sandbox="allow-scripts"
            />
          </div>

          {/* Grader Feedback Result */}
          {gradeResult && (
            <div style={{
              marginTop: '14px',
              background: 'rgba(0,0,0,0.4)',
              borderRadius: '14px',
              padding: '14px',
              border: gradeResult.passedAll ? '1.5px solid #10b981' : '1.5px solid #ef4444'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontWeight: 800, color: gradeResult.passedAll ? '#10b981' : '#ef4444' }}>
                  {gradeResult.passedAll ? '🎉 MASTERY ACHIEVED!' : '⚠️ CRITERIA DEFICIT'}
                </span>
                <span style={{ fontFamily: 'var(--font-game)', fontSize: '1.2rem', color: '#ffd700' }}>
                  Score: {gradeResult.score} / 100
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {gradeResult.breakdown.map((item, idx) => (
                  <div key={idx} style={{ fontSize: '0.8rem', color: item.passed ? '#10b981' : '#94a3b8' }}>
                    {item.passed ? '✅' : '❌'} {item.name} (+{item.weight} pts)
                  </div>
                ))}
              </div>

              {gradeResult.passedAll && (
                <button
                  onClick={handleFinish}
                  className="btn-game-green"
                  style={{ width: '100%', marginTop: '12px', justifyContent: 'center', fontSize: '1.1rem' }}
                >
                  <span>CLAIM GRANDMASTER CROWN 👑</span>
                  <ArrowRight size={20} />
                </button>
              )}
            </div>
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
