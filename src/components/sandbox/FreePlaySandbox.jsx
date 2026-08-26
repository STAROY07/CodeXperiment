import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { 
  Code2, 
  Eye, 
  Save, 
  RotateCcw, 
  Sparkles, 
  Copy, 
  Check, 
  Smartphone, 
  Laptop 
} from 'lucide-react';

export const FreePlaySandbox = () => {
  const { saveProject } = useGame();
  const [activeTab, setActiveTab] = useState('html');
  const [viewMode, setViewMode] = useState('desktop');
  const [projectName, setProjectName] = useState('My Galactic Web Experiment');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const [htmlCode, setHtmlCode] = useState(
`<div class="card">
  <div class="glow-orb">🧪</div>
  <h1>Space Lab Experiment</h1>
  <p>Modify this code freely and build anything you can imagine!</p>
  <button id="magic-btn">Launch Laser ✨</button>
</div>`
  );

  const [cssCode, setCssCode] = useState(
`.card {
  background: linear-gradient(135deg, #0F172A, #1E293B);
  border: 2px solid #00D2FF;
  border-radius: 24px;
  padding: 32px;
  text-align: center;
  color: white;
  max-width: 360px;
  margin: 30px auto;
  box-shadow: 0 0 30px rgba(0, 210, 255, 0.3);
}
.glow-orb {
  font-size: 48px;
  margin-bottom: 12px;
}
#magic-btn {
  background: linear-gradient(135deg, #FF6B35, #FF8C42);
  border: none;
  color: white;
  padding: 12px 24px;
  font-size: 16px;
  font-weight: bold;
  border-radius: 20px;
  cursor: pointer;
  box-shadow: 0 4px 15px rgba(255, 107, 53, 0.4);
}`
  );

  const [jsCode, setJsCode] = useState(
`const btn = document.getElementById("magic-btn");
if (btn) {
  btn.addEventListener("click", () => {
    btn.textContent = "⚡ LASER CHARGED 100%! ⚡";
    btn.style.background = "#10B981";
  });
}`
  );

  const previewDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; padding: 20px; font-family: -apple-system, sans-serif; background: #070A14; }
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

  const handleSave = () => {
    saveProject(projectName, htmlCode, cssCode, jsCode);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="game-container" style={{ maxWidth: '1240px', paddingBottom: '60px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#8B5CF6', fontWeight: 800 }}>🧪 EXPERIMENTAL CODE LAB</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              style={{
                background: '#FFFFFF',
                border: '1.5px solid #CBD5E1',
                borderRadius: '12px',
                padding: '6px 14px',
                color: '#0F172A',
                fontFamily: 'var(--font-game)',
                fontSize: 'clamp(1rem, 3vw, 1.25rem)',
                fontWeight: 700,
                outline: 'none',
                maxWidth: '100%'
              }}
            />
          </div>
        </div>

        <button
          onClick={handleSave}
          className="btn-game-primary"
          style={{ padding: '10px 20px', fontSize: '0.95rem' }}
        >
          <Save size={18} />
          <span>{savedSuccess ? 'Saved to Profile! ✨' : 'Save Project'}</span>
        </button>
      </div>

      {/* Split Code & Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '20px' }}>
        
        {/* Editor */}
        <div className="glass-panel-dark" style={{ padding: '18px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px', overflowX: 'auto' }}>
            <button
              onClick={() => setActiveTab('html')}
              style={{
                background: activeTab === 'html' ? '#FF6B35' : 'rgba(255,255,255,0.06)',
                color: '#FFFFFF',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '36px'
              }}
            >
              HTML &lt;/&gt;
            </button>
            <button
              onClick={() => setActiveTab('css')}
              style={{
                background: activeTab === 'css' ? '#00D2FF' : 'rgba(255,255,255,0.06)',
                color: activeTab === 'css' ? '#000000' : '#FFFFFF',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '36px'
              }}
            >
              CSS &#123; &#125;
            </button>
            <button
              onClick={() => setActiveTab('js')}
              style={{
                background: activeTab === 'js' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                color: '#000000',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '36px'
              }}
            >
              JS ( ) =&gt;
            </button>
          </div>

          {activeTab === 'html' && (
            <textarea
              className="code-area"
              rows={14}
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              style={{ minHeight: '320px' }}
            />
          )}

          {activeTab === 'css' && (
            <textarea
              className="code-area"
              rows={14}
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              style={{ minHeight: '320px' }}
            />
          )}

          {activeTab === 'js' && (
            <textarea
              className="code-area"
              rows={14}
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              style={{ minHeight: '320px' }}
            />
          )}
        </div>

        {/* Preview */}
        <div className="glass-panel-dark" style={{ padding: '18px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 800 }}>LIVE SANDBOX RENDER:</span>
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={() => setViewMode('desktop')}
                style={{
                  background: viewMode === 'desktop' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  border: 'none',
                  color: '#FFFFFF',
                  padding: '6px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                <Laptop size={16} />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                style={{
                  background: viewMode === 'mobile' ? 'rgba(255,255,255,0.2)' : 'transparent',
                  border: 'none',
                  color: '#FFFFFF',
                  padding: '6px',
                  borderRadius: '6px',
                  cursor: 'pointer'
                }}
              >
                <Smartphone size={16} />
              </button>
            </div>
          </div>

          <div style={{
            flex: 1,
            background: '#070A14',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '2px solid #1E293B',
            display: 'flex',
            justifyContent: 'center',
            minHeight: '320px'
          }}>
            <iframe
              title="Sandbox Preview"
              srcDoc={previewDoc}
              style={{
                width: viewMode === 'mobile' ? 'min(100%, 320px)' : '100%',
                height: '100%',
                minHeight: '320px',
                border: 'none',
                transition: 'width 0.3s ease'
              }}
              sandbox="allow-scripts"
            />
          </div>
        </div>

      </div>

    </div>
  );
};
