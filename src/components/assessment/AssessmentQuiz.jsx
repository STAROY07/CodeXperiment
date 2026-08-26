import React, { useState } from 'react';
import { useGame } from '../../context/GameContext';
import { CEP_QUIZZES } from '../../data/gameData';
import { soundFx } from '../../utils/audio';
import { 
  GraduationCap, 
  CheckCircle2, 
  HelpCircle, 
  Star, 
  ArrowRight, 
  RotateCcw, 
  Trophy,
  TrendingUp,
  Award,
  BookOpen,
  Check,
  Sparkles
} from 'lucide-react';

export const AssessmentQuiz = ({ onFinishAssessment, onBackToMap }) => {
  const { gameState, submitPreTest, submitPostTest } = useGame();
  
  const [activeQuizType, setActiveQuizType] = useState('preTest'); // 'preTest' | 'review' | 'postTest'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const quizData = CEP_QUIZZES[activeQuizType === 'review' ? 'preTest' : activeQuizType] || CEP_QUIZZES.preTest;
  const questions = quizData.questions;
  const currentQ = questions[currentQuestionIndex];

  const handleSelectOption = (optionIndex) => {
    soundFx.playClick();
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQ.id]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      soundFx.playClick();
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate score
      let correctCount = 0;
      questions.forEach(q => {
        if (selectedAnswers[q.id] === q.correct) {
          correctCount++;
        }
      });

      if (activeQuizType === 'preTest') {
        submitPreTest(correctCount, questions.length);
      } else if (activeQuizType === 'postTest') {
        submitPostTest(correctCount, questions.length);
      }

      setIsSubmitted(true);
    }
  };

  const handleSwitchTab = (type) => {
    soundFx.playClick();
    setActiveQuizType(type);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const prePercent = gameState.preTestResult?.percentage ?? null;
  const postPercent = gameState.postTestResult?.percentage ?? null;
  const learningGain = prePercent !== null && postPercent !== null ? Math.max(0, postPercent - prePercent) : null;

  return (
    <div className="page-container" style={{ maxWidth: '920px' }}>
      
      {/* Top Banner */}
      <div style={{ textAlign: 'center', marginBottom: '36px' }}>
        <div style={{
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #FFD700, #10B981)',
          margin: '0 auto 12px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          boxShadow: '0 0 25px rgba(255, 215, 0, 0.4)'
        }}>
          🎓
        </div>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 2.8rem)', color: '#0F172A', marginBottom: '8px', fontWeight: 900 }}>
          CEP LEARNING ASSESSMENT
        </h1>
        <p style={{ color: '#64748B', fontSize: '1.05rem', maxWidth: '620px', margin: '0 auto' }}>
          Evaluate your web development knowledge before and after the game to measure your scientific learning gain.
        </p>

        {/* 3 Step Phase Switcher */}
        <div style={{
          display: 'inline-flex',
          background: '#FFFFFF',
          padding: '6px',
          borderRadius: '50px',
          border: '1.5px solid #CBD5E1',
          marginTop: '24px',
          boxShadow: 'var(--shadow-sm)',
          flexWrap: 'wrap',
          gap: '4px',
          justifyContent: 'center'
        }}>
          <button
            onClick={() => handleSwitchTab('preTest')}
            style={{
              background: activeQuizType === 'preTest' ? '#FFD700' : 'transparent',
              color: activeQuizType === 'preTest' ? '#000000' : '#475569',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            1. Pre-Test Quiz
          </button>
          <button
            onClick={() => handleSwitchTab('review')}
            style={{
              background: activeQuizType === 'review' ? '#0284C7' : 'transparent',
              color: activeQuizType === 'review' ? '#FFFFFF' : '#475569',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            2. Curriculum Syllabus
          </button>
          <button
            onClick={() => handleSwitchTab('postTest')}
            style={{
              background: activeQuizType === 'postTest' ? '#10B981' : 'transparent',
              color: activeQuizType === 'postTest' ? '#FFFFFF' : '#475569',
              border: 'none',
              padding: '10px 20px',
              borderRadius: '40px',
              fontWeight: 800,
              fontSize: '0.9rem',
              cursor: 'pointer'
            }}
          >
            3. Post-Test Quiz
          </button>
        </div>
      </div>

      {/* Before vs After Visual Comparison Graph Card */}
      {(prePercent !== null || postPercent !== null) && (
        <div className="card-cream" style={{ marginBottom: '32px', border: '2px solid #10B981' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <TrendingUp size={22} color="#10B981" />
            <h2 style={{ fontSize: '1.35rem', color: '#0F172A' }}>
              Scientific Learning Gain Result
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: '16px',
            marginBottom: '20px'
          }}>
            <div style={{ background: '#F8FAFC', padding: '18px', borderRadius: '18px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
              <div style={{ fontSize: '0.78rem', color: '#64748B', fontWeight: 800 }}>PRE-TEST BASELINE</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '2.2rem', color: '#D97706', fontWeight: 900, marginTop: '4px' }}>
                {prePercent !== null ? `${prePercent}%` : 'Not Taken'}
              </div>
            </div>

            <div style={{ background: '#F0FDF4', padding: '18px', borderRadius: '18px', border: '1.5px solid #10B981', textAlign: 'center' }}>
              <div style={{ fontSize: '0.78rem', color: '#047857', fontWeight: 800 }}>POST-TEST MASTERY</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '2.2rem', color: '#10B981', fontWeight: 900, marginTop: '4px' }}>
                {postPercent !== null ? `${postPercent}%` : 'Not Taken'}
              </div>
            </div>

            {learningGain !== null && (
              <div style={{ background: 'linear-gradient(135deg, #00D2FF, #8B5CF6)', padding: '18px', borderRadius: '18px', color: '#FFFFFF', textAlign: 'center' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'rgba(255,255,255,0.85)' }}>KNOWLEDGE GROWTH</div>
                <div style={{ fontFamily: 'var(--font-game)', fontSize: '2.2rem', fontWeight: 900, marginTop: '4px' }}>
                  +{learningGain}% GAIN!
                </div>
              </div>
            )}
          </div>

          {/* Graphical Growth Bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: '#64748B', marginBottom: '6px', fontWeight: 600 }}>
              <span>Baseline vs Mastery Spectrum</span>
              <span>{learningGain !== null ? `+${learningGain}% Acceleration` : 'In Progress'}</span>
            </div>
            <div style={{ height: '14px', background: '#E2E8F0', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
              {prePercent !== null && (
                <div style={{
                  position: 'absolute',
                  height: '100%',
                  width: `${prePercent}%`,
                  background: '#F59E0B',
                  opacity: 0.75,
                  borderRadius: '8px 0 0 8px'
                }} />
              )}
              {postPercent !== null && (
                <div style={{
                  position: 'absolute',
                  height: '100%',
                  width: `${postPercent}%`,
                  background: 'linear-gradient(90deg, #00D2FF, #10B981)',
                  opacity: 0.9,
                  borderRadius: '8px'
                }} />
              )}
            </div>
          </div>
        </div>
      )}

      {/* Curriculum Syllabus Review Tab */}
      {activeQuizType === 'review' ? (
        <div className="card-cream">
          <h2 style={{ fontSize: '1.4rem', color: '#0F172A', marginBottom: '16px' }}>
            🧪 CEP Core Web Development Curriculum
          </h2>
          <p style={{ color: '#64748B', lineHeight: 1.6, marginBottom: '24px' }}>
            CodeXperiment teaches computer science and web development across 3 core pillars:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
            <div style={{ padding: '16px', borderRadius: '16px', background: '#FFF7ED', border: '1.5px solid #FFEDD5' }}>
              <h3 style={{ color: '#EA580C', fontSize: '1.15rem', marginBottom: '4px' }}>1. HTML Structure & Semantics</h3>
              <p style={{ color: '#7C2D12', fontSize: '0.92rem' }}>Learn tags like &lt;h1&gt;, &lt;p&gt;, &lt;button&gt;, &lt;img&gt;, and &lt;div&gt; to create structured document trees.</p>
            </div>
            <div style={{ padding: '16px', borderRadius: '16px', background: '#F0F9FF', border: '1.5px solid #E0F2FE' }}>
              <h3 style={{ color: '#0284C7', fontSize: '1.15rem', marginBottom: '4px' }}>2. CSS Presentation & Flexbox</h3>
              <p style={{ color: '#0C4A6E', fontSize: '0.92rem' }}>Master color mixing, box models, border-radius, glow effects, and display: flex alignment.</p>
            </div>
            <div style={{ padding: '16px', borderRadius: '16px', background: '#FEFCE8', border: '1.5px solid #FEF08A' }}>
              <h3 style={{ color: '#CA8A04', fontSize: '1.15rem', marginBottom: '4px' }}>3. JavaScript Interactivity & DOM Events</h3>
              <p style={{ color: '#713F12', fontSize: '0.92rem' }}>Store energy in let variables, write functions, and listen for click events with addEventListener.</p>
            </div>
          </div>

          <button
            onClick={() => handleSwitchTab('postTest')}
            className="btn-game-primary"
            style={{ width: '100%', justifyContent: 'center', fontSize: '1.1rem' }}
          >
            <span>TAKE POST-TEST QUIZ NOW ➔</span>
          </button>
        </div>
      ) : (
        /* Quiz Active Form */
        !isSubmitted ? (
          <div className="glass-panel-dark" style={{ padding: '36px 30px', borderRadius: '28px' }}>
            
            {/* Progress bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: '#94A3B8', marginBottom: '10px', fontWeight: 600 }}>
              <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%</span>
            </div>

            <div style={{ height: '8px', background: '#1E293B', borderRadius: '4px', overflow: 'hidden', marginBottom: '28px' }}>
              <div style={{
                height: '100%',
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
                background: activeQuizType === 'preTest' ? 'linear-gradient(90deg, #FFD700, #FF6B35)' : 'linear-gradient(90deg, #10B981, #00D2FF)',
                transition: 'width 0.3s'
              }} />
            </div>

            <h3 style={{ fontSize: '1.35rem', color: '#FFFFFF', marginBottom: '24px', lineHeight: 1.4 }}>
              {currentQ.question}
            </h3>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
              {currentQ.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    style={{
                      padding: '18px 20px',
                      borderRadius: '18px',
                      border: isSelected ? '2px solid #00D2FF' : '1.5px solid rgba(255, 255, 255, 0.1)',
                      background: isSelected ? 'rgba(0, 210, 255, 0.2)' : 'rgba(15, 23, 42, 0.8)',
                      color: '#FFFFFF',
                      fontSize: '1rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      boxShadow: isSelected ? '0 0 20px rgba(0, 210, 255, 0.35)' : 'none',
                      transition: 'all 0.15s',
                      minHeight: '54px'
                    }}
                  >
                    <span style={{ lineHeight: 1.45 }}>{option}</span>
                    {isSelected && <CheckCircle2 size={20} color="#00D2FF" style={{ flexShrink: 0, marginLeft: '12px' }} />}
                  </button>
                );
              })}
            </div>

            {/* Action button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button
                onClick={handleNext}
                disabled={selectedAnswers[currentQ.id] === undefined}
                className="btn-game-primary"
                style={{
                  opacity: selectedAnswers[currentQ.id] === undefined ? 0.5 : 1,
                  cursor: selectedAnswers[currentQ.id] === undefined ? 'not-allowed' : 'pointer',
                  fontSize: '1.05rem',
                  padding: '14px 28px'
                }}
              >
                <span>{currentQuestionIndex === questions.length - 1 ? 'SUBMIT ASSESSMENT 🚀' : 'NEXT QUESTION ➔'}</span>
              </button>
            </div>

          </div>
        ) : (
          /* Results View */
          <div className="glass-panel-dark" style={{ padding: '40px 30px', borderRadius: '32px', textAlign: 'center' }}>
            <div style={{ fontSize: '54px', marginBottom: '14px' }}>
              {activeQuizType === 'postTest' ? '🎓🌟' : '🚀🧪'}
            </div>

            <h2 style={{ fontSize: '2rem', color: '#FFFFFF', marginBottom: '8px' }}>
              {quizData.title} Completed!
            </h2>

            <p style={{ color: '#94A3B8', marginBottom: '28px', fontSize: '1.05rem' }}>
              Thank you for participating in the CodeXperiment academic learning evaluation!
            </p>

            <div style={{
              display: 'inline-block',
              background: 'rgba(0,0,0,0.5)',
              border: '2px solid #10B981',
              borderRadius: '24px',
              padding: '20px 40px',
              marginBottom: '32px'
            }}>
              <div style={{ fontSize: '0.85rem', color: '#94A3B8', fontWeight: 700 }}>YOUR ASSESSMENT SCORE</div>
              <div style={{ fontFamily: 'var(--font-game)', fontSize: '3rem', color: '#10B981', fontWeight: 900 }}>
                {activeQuizType === 'preTest' ? gameState.preTestResult?.percentage : gameState.postTestResult?.percentage}%
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <button
                onClick={() => handleSwitchTab(activeQuizType === 'preTest' ? 'postTest' : 'preTest')}
                className="btn-game-secondary"
                style={{ padding: '12px 24px', fontSize: '1rem' }}
              >
                <span>Take {activeQuizType === 'preTest' ? 'Post-Test Quiz' : 'Pre-Test Quiz'}</span>
              </button>

              <button
                onClick={onBackToMap}
                className="btn-game-primary"
                style={{ padding: '14px 28px', fontSize: '1.05rem' }}
              >
                <span>RETURN TO GAME MAP 🗺️</span>
              </button>
            </div>
          </div>
        )
      )}

    </div>
  );
};
