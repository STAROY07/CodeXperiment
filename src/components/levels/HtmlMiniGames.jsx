import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { soundFx } from '../../utils/audio';
import { HintModal } from '../common/HintModal';
import { 
  Sparkles, 
  Lightbulb, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Code2, 
  HelpCircle,
  Eye,
  Play
} from 'lucide-react';

export const HtmlMiniGames = ({ level, onBackToMap }) => {
  const { completeLevel } = useGame();
  const [showHintModal, setShowHintModal] = useState(false);

  // ==========================================
  // LEVEL 1: TAG MATCH MINI-GAME
  // ==========================================
  if (level.id === 'w1-l1') {
    return <TagMatchGame level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }

  // ==========================================
  // LEVEL 2: SCIENTIST CARD BUILDER
  // ==========================================
  if (level.id === 'w1-l2') {
    return <CharacterCardBuilder level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }

  // ==========================================
  // LEVEL 3: MISSING TAG DETECTIVE
  // ==========================================
  if (level.id === 'w1-l3') {
    return <TagHuntDetective level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
  }

  // ==========================================
  // LEVEL 4: HTML BOSS SPACE LAUNCHPAD
  // ==========================================
  return <HtmlBossLevel level={level} onBackToMap={onBackToMap} onComplete={completeLevel} />;
};

// ------------------------------------------------------------
// 1. Tag Match Sub-Component
// ------------------------------------------------------------
const TagMatchGame = ({ level, onBackToMap, onComplete }) => {
  const [selectedTag, setSelectedTag] = useState(null);
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [feedback, setFeedback] = useState('Select a tag on the left, then click its matching match on the right!');
  const [showHints, setShowHints] = useState(false);

  const tags = [
    { id: 't1', code: '<h1>...</h1>', matchId: 'm1', label: 'Main Big Heading' },
    { id: 't2', code: '<p>...</p>', matchId: 'm2', label: 'Story Paragraph Text' },
    { id: 't3', code: '<button>Click</button>', matchId: 'm3', label: 'Clickable Action Button' },
    { id: 't4', code: '<img src="..." />', matchId: 'm4', label: 'Picture / Image Element' }
  ];

  const meanings = [
    { id: 'm3', text: '🖱️ Clickable Action Button', matchId: 't3' },
    { id: 'm1', text: '📢 Main Big Heading', matchId: 't1' },
    { id: 'm4', text: '🖼️ Picture / Image Element', matchId: 't4' },
    { id: 'm2', text: '📝 Story Paragraph Text', matchId: 't2' }
  ];

  const handleTagClick = (tag) => {
    if (matchedPairs.includes(tag.id)) return;
    soundFx.playClick();
    setSelectedTag(tag);
    setFeedback(`Selected tag: ${tag.code}. Now pick its matching purpose!`);
  };

  const handleMeaningClick = (meaning) => {
    if (matchedPairs.includes(meaning.matchId)) return;
    if (!selectedTag) {
      soundFx.playError();
      setFeedback('Select a tag on the left first!');
      return;
    }

    if (selectedTag.matchId === meaning.id) {
      // Correct Match!
      soundFx.playCoin();
      const newMatched = [...matchedPairs, selectedTag.id];
      setMatchedPairs(newMatched);
      setSelectedTag(null);
      setFeedback(`🎉 Awesome! ${selectedTag.code} creates ${meaning.text}!`);

      if (newMatched.length === tags.length) {
        // Complete!
        setTimeout(() => {
          onComplete(level.id, 3, 20, 10, 'badge-first-step');
        }, 600);
      }
    } else {
      // Wrong Match
      soundFx.playError();
      setFeedback(`💡 Not quite! Keep trying or ask Dr. Byte for a hint!`);
    }
  };

  return (
    <div className="game-container" style={{ maxWidth: '900px', paddingBottom: '60px' }}>
      
      {/* Top Level Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#FF6B35', fontWeight: 800 }}>WORLD 1 • LAB 01</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>{level.title}</h2>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setShowHints(true)}
            className="btn-game-secondary"
            style={{ padding: '8px 16px', fontSize: '0.85rem', color: '#D97706' }}
          >
            <Lightbulb size={16} />
            <span>Hint</span>
          </button>
          <button
            onClick={onBackToMap}
            className="btn-game-secondary"
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            Exit Lab
          </button>
        </div>
      </div>

      {/* Mascot Tip & Feedback Box */}
      <div className="glass-panel-dark" style={{
        padding: '16px 20px',
        borderRadius: '18px',
        marginBottom: '24px',
        border: '1.5px solid rgba(255, 107, 53, 0.45)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{ fontSize: '28px' }}>🤖</div>
        <div style={{ fontSize: '0.95rem', color: '#F8FAFC', fontWeight: 600 }}>
          {feedback}
        </div>
      </div>

      {/* Matching Columns */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
        gap: '20px',
        marginBottom: '30px'
      }}>
        
        {/* Left Column: Code Tags */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#FF6B35', marginBottom: '4px' }}>1. HTML Tags</h3>
          {tags.map((tag) => {
            const isMatched = matchedPairs.includes(tag.id);
            const isSelected = selectedTag?.id === tag.id;

            return (
              <div
                key={tag.id}
                onClick={() => handleTagClick(tag)}
                className="glass-panel"
                style={{
                  padding: '18px',
                  borderRadius: '16px',
                  cursor: isMatched ? 'default' : 'pointer',
                  border: isMatched ? '2px solid #10b981' : isSelected ? '2px solid #ff6b35' : '1px solid var(--border-glass)',
                  background: isMatched ? 'rgba(16, 185, 129, 0.15)' : isSelected ? 'rgba(255, 107, 53, 0.2)' : 'rgba(15, 23, 42, 0.7)',
                  fontFamily: 'var(--font-code)',
                  fontSize: '1.1rem',
                  fontWeight: 700,
                  color: isMatched ? '#10b981' : '#ffffff',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: isSelected ? '0 0 20px rgba(255, 107, 53, 0.4)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                <span>{tag.code}</span>
                {isMatched && <CheckCircle2 size={20} color="#10b981" />}
              </div>
            );
          })}
        </div>

        {/* Right Column: Webpage Meanings */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ fontSize: '1.1rem', color: '#00d2ff', marginBottom: '4px' }}>2. What It Creates</h3>
          {meanings.map((meaning) => {
            const isMatched = matchedPairs.includes(meaning.matchId);

            return (
              <div
                key={meaning.id}
                onClick={() => handleMeaningClick(meaning)}
                className="glass-panel"
                style={{
                  padding: '18px',
                  borderRadius: '16px',
                  cursor: isMatched ? 'default' : 'pointer',
                  border: isMatched ? '2px solid #10b981' : '1px solid var(--border-glass)',
                  background: isMatched ? 'rgba(16, 185, 129, 0.15)' : 'rgba(15, 23, 42, 0.7)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: isMatched ? '#10b981' : '#e2e8f0',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s'
                }}
              >
                <span>{meaning.text}</span>
                {isMatched && <CheckCircle2 size={20} color="#10b981" />}
              </div>
            );
          })}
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
// 2. Character Profile Builder Sub-Component
// ------------------------------------------------------------
const CharacterCardBuilder = ({ level, onBackToMap, onComplete }) => {
  const [heroName, setHeroName] = useState('Quantum Nova');
  const [heroPower, setHeroPower] = useState('Creates laser shields with pure CSS');
  const [avatarSeed, setAvatarSeed] = useState('Nova');
  const [hasTestedButton, setHasTestedButton] = useState(false);
  const [showHints, setShowHints] = useState(false);

  const generatedHtml = `<div class="scientist-badge">\n  <img src="https://api.dicebear.com/7.x/bottts/svg?seed=${avatarSeed}" alt="Scientist Avatar" />\n  <h1>${heroName}</h1>\n  <p>${heroPower}</p>\n  <button onclick="activate()">Activate Power ⚡</button>\n</div>`;

  const handleFinish = () => {
    soundFx.playSuccess();
    onComplete(level.id, 3, 30, 15);
  };

  return (
    <div className="game-container" style={{ maxWidth: '1000px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#FF6B35', fontWeight: 800 }}>WORLD 1 • LAB 02</span>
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
        
        {/* Controls & Live Code */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel" style={{ padding: '20px', borderRadius: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', color: '#ff6b35', marginBottom: '14px' }}>
              🛠️ Scientist Data Inputs
            </h3>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Tag: &lt;h1&gt; (Scientist Name)
              </label>
              <input
                type="text"
                value={heroName}
                onChange={(e) => setHeroName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '10px',
                  color: '#ffffff',
                  fontFamily: 'var(--font-game)',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Tag: &lt;p&gt; (Superpower Description)
              </label>
              <input
                type="text"
                value={heroPower}
                onChange={(e) => setHeroPower(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  background: 'rgba(0,0,0,0.4)',
                  border: '1px solid var(--border-glass)',
                  borderRadius: '10px',
                  color: '#ffffff',
                  fontSize: '0.9rem',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Tag: &lt;img&gt; (Avatar Style)
              </label>
              <div style={{ display: 'flex', gap: '8px' }}>
                {['Nova', 'Spark', 'Echo', 'Titan'].map((seed) => (
                  <button
                    key={seed}
                    onClick={() => {
                      soundFx.playClick();
                      setAvatarSeed(seed);
                    }}
                    style={{
                      background: avatarSeed === seed ? '#ff6b35' : 'rgba(255,255,255,0.08)',
                      border: 'none',
                      color: '#ffffff',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      fontSize: '0.8rem',
                      fontWeight: 700
                    }}
                  >
                    {seed}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Generated Real HTML View */}
          <div className="glass-panel" style={{ padding: '16px', borderRadius: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
              <Code2 size={16} color="#ff6b35" />
              <span style={{ fontSize: '0.8rem', color: '#ff6b35', fontWeight: 800 }}>LIVE GENERATED HTML CODE</span>
            </div>
            <pre style={{
              fontFamily: 'var(--font-code)',
              fontSize: '0.85rem',
              color: '#38bdf8',
              lineHeight: 1.5,
              background: '#040711',
              padding: '12px',
              borderRadius: '10px',
              overflowX: 'auto'
            }}>
              {generatedHtml}
            </pre>
          </div>

        </div>

        {/* Live Visual Card Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          <div className="glass-panel" style={{
            padding: '30px 20px',
            borderRadius: '24px',
            textAlign: 'center',
            border: '2px solid #ff6b35',
            boxShadow: '0 0 30px rgba(255, 107, 53, 0.25)',
            background: 'linear-gradient(180deg, rgba(255, 107, 53, 0.1), rgba(15, 23, 42, 0.9))'
          }}>
            <div style={{
              width: '90px',
              height: '90px',
              borderRadius: '50%',
              margin: '0 auto 16px auto',
              background: '#1e293b',
              border: '3px solid #ff6b35',
              overflow: 'hidden'
            }}>
              <img 
                src={`https://api.dicebear.com/7.x/bottts/svg?seed=${avatarSeed}`} 
                alt="Scientist" 
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            <h1 style={{ fontSize: '1.7rem', color: '#ffffff', marginBottom: '8px' }}>
              {heroName}
            </h1>

            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '20px', padding: '0 10px' }}>
              {heroPower}
            </p>

            <button
              onClick={() => {
                soundFx.playCoin();
                setHasTestedButton(true);
                alert(`⚡ [POWER ACTIVATED] ${heroName} unleashed: ${heroPower}!`);
              }}
              className="btn-game-orange"
              style={{ padding: '10px 24px', fontSize: '1rem' }}
            >
              Activate Power ⚡
            </button>
          </div>

          <button
            onClick={handleFinish}
            className="btn-game-green"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.15rem' }}
          >
            <span>SUBMIT LAB EXPERIMENT 🚀</span>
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
// 3. Missing Tag Hunt Detective Sub-Component
// ------------------------------------------------------------
const TagHuntDetective = ({ level, onBackToMap, onComplete }) => {
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showHints, setShowHints] = useState(false);
  const [feedback, setFeedback] = useState('Look at the code below! What essential tag is missing to create the button?');

  const brokenSnippet = `<div class="station">\n  <h1>Orbit Defense Center</h1>\n  <p>Status: All shields active</p>\n  ??? FIRE LASER ???\n</div>`;

  const options = [
    { id: 'opt1', text: '<button>FIRE LASER</button>', isCorrect: true, reason: 'Yes! <button> makes an interactive clickable trigger.' },
    { id: 'opt2', text: '<img>FIRE LASER</img>', isCorrect: false, reason: '<img> is for images, not clickable text buttons.' },
    { id: 'opt3', text: '<p>FIRE LASER</p>', isCorrect: false, reason: '<p> only creates plain text, not a button.' },
    { id: 'opt4', text: '<h1>FIRE LASER<h1>', isCorrect: false, reason: '<h1> is for headings, and the closing tag is missing the slash /.' }
  ];

  const handleSelect = (option) => {
    soundFx.playClick();
    setSelectedAnswer(option);

    if (option.isCorrect) {
      soundFx.playSuccess();
      setFeedback(`🎉 Correct! ${option.reason}`);
      setTimeout(() => {
        onComplete(level.id, 3, 40, 20);
      }, 700);
    } else {
      soundFx.playError();
      setFeedback(`💡 Not quite. ${option.reason}`);
    }
  };

  return (
    <div className="game-container" style={{ maxWidth: '840px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#FF6B35', fontWeight: 800 }}>WORLD 1 • LAB 03</span>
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

      <div className="glass-panel-dark" style={{
        padding: '16px 20px',
        borderRadius: '18px',
        marginBottom: '20px',
        border: '1.5px solid rgba(255, 107, 53, 0.45)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div style={{ fontSize: '28px' }}>🕵️</div>
        <div style={{ fontSize: '0.95rem', color: '#F8FAFC', fontWeight: 600 }}>
          {feedback}
        </div>
      </div>

      {/* Code Viewer */}
      <div className="glass-panel-dark" style={{ padding: '20px', borderRadius: '20px', marginBottom: '24px' }}>
        <div style={{ fontSize: '0.8rem', color: '#FF6B35', fontWeight: 800, marginBottom: '8px' }}>
          BROKEN CODE INSPECTOR:
        </div>
        <pre style={{
          fontFamily: 'var(--font-code)',
          fontSize: '1rem',
          color: '#38BDF8',
          lineHeight: 1.6,
          background: '#040711',
          padding: '16px',
          borderRadius: '12px',
          overflowX: 'auto',
          maxWidth: '100%'
        }}>
          {brokenSnippet}
        </pre>
      </div>

      {/* Multiple Choice Tag Options */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '14px' }}>
        {options.map((opt) => {
          const isSelected = selectedAnswer?.id === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt)}
              className="glass-panel-dark"
              style={{
                padding: '18px',
                borderRadius: '16px',
                border: isSelected ? (opt.isCorrect ? '2px solid #10B981' : '2px solid #FF3366') : '1px solid var(--border-glass-dark)',
                background: isSelected ? (opt.isCorrect ? 'rgba(16, 185, 129, 0.25)' : 'rgba(255, 51, 102, 0.25)') : 'rgba(15, 23, 42, 0.85)',
                color: '#FFFFFF',
                fontFamily: 'var(--font-code)',
                fontSize: '0.95rem',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                minHeight: '52px'
              }}
            >
              <span>{opt.text}</span>
              {isSelected && (opt.isCorrect ? <CheckCircle2 size={18} color="#10B981" /> : <span>❌</span>)}
            </button>
          );
        })}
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
// 4. HTML Boss Level Sub-Component
// ------------------------------------------------------------
const HtmlBossLevel = ({ level, onBackToMap, onComplete }) => {
  const [code, setCode] = useState(
`<h1>Space Station Alpha</h1>
<p>Orbit altitude: 400km above Earth.</p>
<button onclick="alert('Rocket Launched!')">Launch Spaceship 🚀</button>`
  );
  const [showHints, setShowHints] = useState(false);

  const hasHeading = code.includes('<h1') && code.includes('</h1>');
  const hasParagraph = code.includes('<p') && code.includes('</p>');
  const hasButton = code.includes('<button') && code.includes('</button>');

  const isAllValid = hasHeading && hasParagraph && hasButton;

  const handleTestRun = () => {
    if (isAllValid) {
      soundFx.playLevelUp();
      onComplete(level.id, 3, 50, 25, 'badge-html-hero');
    } else {
      soundFx.playError();
      alert('Make sure your HTML includes <h1>, <p>, and a properly closed <button> tag!');
    }
  };

  return (
    <div className="game-container" style={{ maxWidth: '1100px', paddingBottom: '60px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#FF6B35', fontWeight: 800 }}>👑 WORLD 1 BOSS LEVEL</span>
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

      {/* Split Code Editor & Live Preview */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
        gap: '20px',
        marginBottom: '24px'
      }}>
        
        {/* Editor */}
        <div className="glass-panel" style={{ padding: '18px', borderRadius: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Code2 size={18} color="#ff6b35" />
              <span style={{ fontFamily: 'var(--font-game)', fontSize: '1rem', color: '#ff6b35' }}>HTML Code Editor</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Type directly below</span>
          </div>

          <textarea
            className="code-area"
            rows={10}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={{ width: '100%', minHeight: '200px', marginBottom: '14px' }}
          />

          {/* Real-Time Validator Requirements */}
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 800 }}>BOSS REQUIREMENTS:</div>
            <div style={{ fontSize: '0.85rem', color: hasHeading ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {hasHeading ? '✅' : '❌'} Heading Tag: &lt;h1&gt;...&lt;/h1&gt;
            </div>
            <div style={{ fontSize: '0.85rem', color: hasParagraph ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {hasParagraph ? '✅' : '❌'} Paragraph Tag: &lt;p&gt;...&lt;/p&gt;
            </div>
            <div style={{ fontSize: '0.85rem', color: hasButton ? '#10b981' : '#ef4444', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {hasButton ? '✅' : '❌'} Button Tag: &lt;button&gt;...&lt;/button&gt;
            </div>
          </div>
        </div>

        {/* Live Preview Window */}
        <div className="glass-panel" style={{ padding: '18px', borderRadius: '20px', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
            <Eye size={18} color="#00d2ff" />
            <span style={{ fontFamily: 'var(--font-game)', fontSize: '1rem', color: '#00d2ff' }}>Live Webpage Preview</span>
          </div>

          <div 
            className="preview-window"
            style={{
              flex: 1,
              background: '#0b1120',
              padding: '24px',
              borderRadius: '12px',
              border: '2px solid #334155',
              color: '#ffffff',
              textAlign: 'center'
            }}
            dangerouslySetInnerHTML={{ __html: code }}
          />

          <button
            onClick={handleTestRun}
            className="btn-game-primary"
            style={{ marginTop: '16px', justifyContent: 'center' }}
          >
            <Play size={18} />
            <span>LAUNCH BOSS VALIDATOR 🚀</span>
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
