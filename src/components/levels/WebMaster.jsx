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
          <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 800 }}>👑 WORLD 6 • GRANDMASTER LEVEL</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setShowReference(!showReference)}
            className="btn-game-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem', color: '#059669' }}
          >
            <Layers size={16} />
            <span>{showReference ? 'Hide Goal' : 'View Goal 🎯'}</span>
          </button>

          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 14px', color: '#D97706', fontSize: '0.85rem' }}>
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
        <div className="glass-panel-dark" style={{
          padding: '16px 20px',
          borderRadius: '18px',
          marginBottom: '16px',
          border: '1.5px solid #10B981',
          background: 'rgba(16, 185, 129, 0.12)'
        }}>
          <h4 style={{ color: '#10B981', fontSize: '1rem', marginBottom: '4px' }}>🎯 Target Specification:</h4>
          <p style={{ fontSize: '0.9rem', color: '#F8FAFC' }}>{level.targetDescription}</p>
        </div>
      )}

      {/* Main Split Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '20px', marginBottom: '20px' }}>
        
        {/* Editor */}
        <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px', overflowX: 'auto' }}>
            <button
              onClick={() => setActiveTab('html')}
              style={{
                background: activeTab === 'html' ? '#FF6B35' : 'rgba(255,255,255,0.06)',
                color: '#FFFFFF',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.82rem',
                minHeight: '36px'
              }}
            >
              index.html
            </button>
            <button
              onClick={() => setActiveTab('css')}
              style={{
                background: activeTab === 'css' ? '#00D2FF' : 'rgba(255,255,255,0.06)',
                color: activeTab === 'css' ? '#000000' : '#FFFFFF',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.82rem',
                minHeight: '36px'
              }}
            >
              style.css
            </button>
            <button
              onClick={() => setActiveTab('js')}
              style={{
                background: activeTab === 'js' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                color: '#000000',
                border: 'none',
                padding: '6px 14px',
                borderRadius: '8px',
                fontWeight: 700,
                cursor: 'pointer',
                fontSize: '0.82rem',
                minHeight: '36px'
              }}
            >
              script.js
            </button>
          </div>

          {activeTab === 'html' && (
            <textarea
              className="code-area"
              rows={12}
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              style={{ minHeight: '280px' }}
            />
          )}

          {activeTab === 'css' && (
            <textarea
              className="code-area"
              rows={12}
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              style={{ minHeight: '280px' }}
            />
          )}

          {activeTab === 'js' && (
            <textarea
              className="code-area"
              rows={12}
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              style={{ minHeight: '280px' }}
            />
          )}

          <button
            onClick={runAutomatedGrader}
            className="btn-game-primary"
            style={{ marginTop: '12px', justifyContent: 'center', background: 'linear-gradient(135deg, #10B981, #059669)' }}
          >
            <Play size={16} />
            <span>RUN CODE AUDIT & AI GRADER 🤖</span>
          </button>
        </div>

        {/* Live Web View */}
        <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 800, marginBottom: '10px' }}>
            AUTONOMOUS CYBER-RENDER:
          </div>

          <div style={{
            flex: 1,
            background: '#080C1A',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '2px solid #1E293B',
            minHeight: '280px'
          }}>
            <iframe
              title="Webmaster Preview"
              srcDoc={previewDoc}
              style={{ width: '100%', height: '100%', minHeight: '280px', border: 'none' }}
              sandbox="allow-scripts"
            />
          </div>

          {gradeResult && (
            <div style={{
              marginTop: '12px',
              background: gradeResult.passedAll ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              border: gradeResult.passedAll ? '1.5px solid #10B981' : '1.5px solid #EF4444',
              borderRadius: '12px',
              padding: '12px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontWeight: 800, color: gradeResult.passedAll ? '#10B981' : '#EF4444' }}>
                  {gradeResult.passedAll ? 'GRADE: PASSED (EXCELLENT)' : 'GRADE: NEEDS REFINEMENT'}
                </span>
                <span style={{ fontWeight: 900, fontSize: '1.1rem', color: '#FFFFFF' }}>{gradeResult.score}/100</span>
              </div>

              {gradeResult.passedAll && (
                <button
                  onClick={handleFinish}
                  className="btn-game-green"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '8px' }}
                >
                  <span>CLAIM GRANDMASTER CROWN 👑</span>
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          )}

        </div>

      </div>

      <HintModal levelId={level.id} hints={level.hints} isOpen={showHints} onClose={() => setShowHints(false)} />
    </div>
  );
};
