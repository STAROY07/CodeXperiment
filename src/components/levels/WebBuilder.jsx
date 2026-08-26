import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Code2, 
  Eye, 
  Play, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Save, 
  Sparkles,
  Smartphone,
  Laptop
} from 'lucide-react';

export const WebBuilder = ({ level, onBackToMap }) => {
  const { completeLevel, saveProject } = useGame();
  
  const [activeTab, setActiveTab] = useState('html'); // 'html' | 'css' | 'js'
  const [htmlCode, setHtmlCode] = useState(level.starterHtml || '');
  const [cssCode, setCssCode] = useState(level.starterCss || '');
  const [jsCode, setJsCode] = useState(level.starterJs || '');
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'mobile'
  const [showHints, setShowHints] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Generate sandboxed combined document for live preview
  const previewDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          * { box-sizing: border-box; }
          body { margin: 0; padding: 12px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
          ${cssCode}
        </style>
      </head>
      <body>
        ${htmlCode}
        <script>
          try {
            ${jsCode}
          } catch (e) {
            console.error("User script error:", e);
          }
        </script>
      </body>
    </html>
  `;

  // Evaluate requirements
  const evaluatedRequirements = (level.requirements || []).map(req => {
    const passed = req.test ? req.test(htmlCode, cssCode, jsCode) : true;
    return { ...req, passed };
  });

  const allRequirementsMet = evaluatedRequirements.every(r => r.passed);

  const handleSave = () => {
    saveProject(level.title, htmlCode, cssCode, jsCode);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = () => {
    soundFx.playClick();
    setHtmlCode(level.starterHtml || '');
    setCssCode(level.starterCss || '');
    setJsCode(level.starterJs || '');
  };

  const handleFinish = () => {
    soundFx.playLevelUp();
    completeLevel(level.id, 3, 60, 30, level.badgeUnlocked);
  };

  return (
    <div className="game-container" style={{ maxWidth: '1240px', paddingBottom: '60px' }}>
      
      {/* Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#8B5CF6', fontWeight: 800 }}>WORLD 5 • WEB BUILDER 0{level.number}</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleSave}
            className="btn-game-secondary"
            style={{ padding: '8px 14px', fontSize: '0.85rem', color: savedSuccess ? '#10B981' : '#0F172A' }}
          >
            <Save size={16} />
            <span>{savedSuccess ? 'Saved! ✨' : 'Save Project'}</span>
          </button>

          <button onClick={() => setShowHints(true)} className="btn-game-secondary" style={{ padding: '8px 14px', color: '#D97706', fontSize: '0.85rem' }}>
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>

          <button onClick={handleReset} className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            <RotateCcw size={16} />
            <span>Reset</span>
          </button>

          <button onClick={onBackToMap} className="btn-game-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
            Exit
          </button>
        </div>
      </div>

      {/* Main Split IDE Workspace */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
        gap: '20px',
        marginBottom: '20px'
      }}>
        
        {/* Left Column: Code Editor Tabs */}
        <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          
          {/* Tab Selector */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', paddingBottom: '10px', overflowX: 'auto' }}>
            <button
              onClick={() => { soundFx.playClick(); setActiveTab('html'); }}
              style={{
                background: activeTab === 'html' ? '#FF6B35' : 'rgba(255,255,255,0.06)',
                color: '#FFFFFF',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '38px'
              }}
            >
              HTML &lt;/&gt;
            </button>

            <button
              onClick={() => { soundFx.playClick(); setActiveTab('css'); }}
              style={{
                background: activeTab === 'css' ? '#00D2FF' : 'rgba(255,255,255,0.06)',
                color: activeTab === 'css' ? '#000000' : '#FFFFFF',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '38px'
              }}
            >
              CSS &#123; &#125;
            </button>

            <button
              onClick={() => { soundFx.playClick(); setActiveTab('js'); }}
              style={{
                background: activeTab === 'js' ? '#FFD700' : 'rgba(255,255,255,0.06)',
                color: '#000000',
                border: 'none',
                padding: '6px 16px',
                borderRadius: '10px',
                fontWeight: 800,
                cursor: 'pointer',
                fontSize: '0.85rem',
                minHeight: '38px'
              }}
            >
              JS ( ) =&gt;
            </button>
          </div>

          {/* Active Tab Textarea */}
          {activeTab === 'html' && (
            <textarea
              className="code-area"
              rows={12}
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              style={{ minHeight: '300px' }}
              placeholder="Write your HTML markup here..."
            />
          )}

          {activeTab === 'css' && (
            <textarea
              className="code-area"
              rows={12}
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              style={{ minHeight: '300px' }}
              placeholder="Write your CSS stylesheet here..."
            />
          )}

          {activeTab === 'js' && (
            <textarea
              className="code-area"
              rows={12}
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              style={{ minHeight: '300px' }}
              placeholder="Write your JavaScript logic here..."
            />
          )}

          {/* Requirements Checklist */}
          <div style={{
            background: 'rgba(0, 0, 0, 0.45)',
            borderRadius: '14px',
            padding: '12px 14px',
            marginTop: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px'
          }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 800 }}>
              PROJECT REQUIREMENTS:
            </div>
            {evaluatedRequirements.map((req, idx) => (
              <div key={idx} style={{ fontSize: '0.82rem', color: req.passed ? '#10B981' : '#94A3B8', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {req.passed ? '✅' : '⚪'} {req.text}
              </div>
            ))}
          </div>

        </div>

        {/* Right Column: Live Browser Window Preview */}
        <div className="glass-panel-dark" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          
          {/* Browser Header Bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#EF4444' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F59E0B' }} />
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#10B981' }} />
              <span style={{ fontSize: '0.75rem', color: '#94A3B8', marginLeft: '6px' }}>
                https://codexperiment.app/live/{level.projectType}
              </span>
            </div>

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

          {/* Iframe Preview Container */}
          <div style={{
            flex: 1,
            background: '#FFFFFF',
            borderRadius: '12px',
            overflow: 'hidden',
            border: '2px solid #334155',
            display: 'flex',
            justifyContent: 'center',
            minHeight: '340px'
          }}>
            <iframe
              title="Live Preview"
              srcDoc={previewDoc}
              style={{
                width: viewMode === 'mobile' ? 'min(100%, 320px)' : '100%',
                height: '100%',
                minHeight: '340px',
                border: 'none',
                background: '#FFFFFF',
                transition: 'width 0.3s ease'
              }}
              sandbox="allow-scripts"
            />
          </div>

          <button
            onClick={handleFinish}
            className="btn-game-primary"
            style={{
              marginTop: '14px',
              justifyContent: 'center',
              fontSize: '1.15rem',
              background: 'linear-gradient(135deg, #A855F7, #6366F1)'
            }}
          >
            <span>SUBMIT COMPLETED WEBPAGE 🚀</span>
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
