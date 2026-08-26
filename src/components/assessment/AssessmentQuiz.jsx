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
  Award
} from 'lucide-react';

export const AssessmentQuiz = ({ onFinishAssessment, onBackToMap }) => {
  const { gameState, submitPreTest, submitPostTest } = useGame();
  
  const [activeQuizType, setActiveQuizType] = useState('preTest'); // 'preTest' | 'postTest'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const quizData = CEP_QUIZZES[activeQuizType];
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
      } else {
        submitPostTest(correctCount, questions.length);
      }

      setIsSubmitted(true);
    }
  };

  const handleResetQuiz = (type) => {
    soundFx.playClick();
    setActiveQuizType(type);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  return (
    <div className="game-container" style={{ maxWidth: '860px', paddingBottom: '60px' }}>
      
      {/* Top Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: '#D97706', fontWeight: 800 }}>CEP ASSESSMENT SUITE 🎓</span>
          <h2 style={{ fontSize: '1.8rem', color: '#0F172A' }}>Learning Evaluation & Gain</h2>
        </div>

        {/* Switcher */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => handleResetQuiz('preTest')}
            style={{
              background: activeQuizType === 'preTest' ? '#FFD700' : '#FFFFFF',
              color: '#0F172A',
              border: activeQuizType === 'preTest' ? '2px solid #D97706' : '1.5px solid #CBD5E1',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.85rem',
              cursor: 'pointer',
              minHeight: '40px'
            }}
          >
            Pre-Test Quiz
          </button>
          <button
            onClick={() => handleResetQuiz('postTest')}
            style={{
              background: activeQuizType === 'postTest' ? '#10B981' : '#FFFFFF',
              color: activeQuizType === 'postTest' ? '#FFFFFF' : '#0F172A',
              border: activeQuizType === 'postTest' ? '2px solid #059669' : '1.5px solid #CBD5E1',
              padding: '8px 16px',
              borderRadius: '12px',
              fontWeight: 800,
              fontSize: '0.85rem',
              cursor: 'pointer',
              minHeight: '40px'
            }}
          >
            Post-Test Quiz
          </button>
        </div>
      </div>

      {/* Before vs After Score Comparison Pill */}
      {(gameState.preTestResult || gameState.postTestResult) && (
        <div 
          className="glass-panel-dark"
          style={{
            padding: '16px 20px',
            borderRadius: '20px',
            marginBottom: '24px',
            border: '1.5px solid rgba(255, 215, 0, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            gap: '16px',
            background: 'linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(16, 185, 129, 0.1))'
          }}
        >
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 800 }}>BEFORE GAMEPLAY (PRE-TEST)</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#FFD700', fontWeight: 800 }}>
              {gameState.preTestResult ? `${gameState.preTestResult.percentage}% (${gameState.preTestResult.score}/${gameState.preTestResult.total})` : 'Not Taken'}
            </div>
          </div>

          <div style={{ fontSize: '24px', color: '#94A3B8' }}>➔</div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: 800 }}>AFTER GAMEPLAY (POST-TEST)</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '1.5rem', color: '#10B981', fontWeight: 800 }}>
              {gameState.postTestResult ? `${gameState.postTestResult.percentage}% (${gameState.postTestResult.score}/${gameState.postTestResult.total})` : 'Not Taken'}
            </div>
          </div>

          {gameState.preTestResult && gameState.postTestResult && (
            <div style={{
              background: 'rgba(16, 185, 129, 0.2)',
              border: '1px solid #10B981',
              padding: '6px 14px',
              borderRadius: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              color: '#10B981',
              fontFamily: 'var(--font-game)',
              fontWeight: 800
            }}>
              <TrendingUp size={18} />
              <span>+{Math.max(0, gameState.postTestResult.percentage - gameState.preTestResult.percentage)}% GAIN!</span>
            </div>
          )}
        </div>
      )}

      {/* Main Quiz Flow */}
      {!isSubmitted ? (
        <div className="glass-panel-dark" style={{ padding: '28px 24px', borderRadius: '24px' }}>
          
          {/* Progress bar */}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#94A3B8', marginBottom: '8px' }}>
            <span>Question {currentQuestionIndex + 1} of {questions.length}</span>
            <span>{Math.round(((currentQuestionIndex + 1) / questions.length) * 100)}%</span>
          </div>

          <div style={{ height: '6px', background: '#1E293B', borderRadius: '3px', overflow: 'hidden', marginBottom: '24px' }}>
            <div style={{
              height: '100%',
              width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              background: activeQuizType === 'preTest' ? 'linear-gradient(90deg, #FFD700, #FF8C42)' : 'linear-gradient(90deg, #10B981, #00D2FF)',
              transition: 'width 0.3s'
            }} />
          </div>

          <h3 style={{ fontSize: '1.25rem', color: '#FFFFFF', marginBottom: '20px', lineHeight: 1.35 }}>
            {currentQ.question}
          </h3>

          {/* Options */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
            {currentQ.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className="glass-panel-dark"
                  style={{
                    padding: '16px',
                    borderRadius: '16px',
                    border: isSelected ? '2px solid #00D2FF' : '1px solid rgba(255, 255, 255, 0.1)',
                    background: isSelected ? 'rgba(0, 210, 255, 0.18)' : 'rgba(15, 23, 42, 0.75)',
                    color: '#FFFFFF',
                    fontSize: '0.95rem',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: isSelected ? '0 0 15px rgba(0, 210, 255, 0.3)' : 'none',
                    transition: 'all 0.15s',
                    minHeight: '48px'
                  }}
                >
                  <span style={{ lineHeight: 1.4 }}>{option}</span>
                  {isSelected && <CheckCircle2 size={18} color="#00D2FF" style={{ flexShrink: 0, marginLeft: '8px' }} />}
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
                cursor: selectedAnswers[currentQ.id] === undefined ? 'not-allowed' : 'pointer'
              }}
            >
              <span>{currentQuestionIndex === questions.length - 1 ? 'SUBMIT ASSESSMENT 🚀' : 'NEXT QUESTION ➔'}</span>
            </button>
          </div>

        </div>
      ) : (
        /* Results View */
        <div className="glass-panel-dark" style={{ padding: '36px 24px', borderRadius: '28px', textAlign: 'center' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>
            {activeQuizType === 'postTest' ? '🎓🌟' : '🚀🧪'}
          </div>

          <h2 style={{ fontSize: '1.8rem', color: '#FFFFFF', marginBottom: '6px' }}>
            {quizData.title} Completed!
          </h2>

          <p style={{ color: '#94A3B8', marginBottom: '24px' }}>
            Thank you for participating in the CodeXperiment scientific learning study!
          </p>

          <div style={{
            display: 'inline-block',
            background: 'rgba(0,0,0,0.45)',
            border: '2px solid #10B981',
            borderRadius: '20px',
            padding: '16px 32px',
            marginBottom: '28px'
          }}>
            <div style={{ fontSize: '0.85rem', color: '#94A3B8' }}>YOUR SCORE</div>
            <div style={{ fontFamily: 'var(--font-game)', fontSize: '2.5rem', color: '#10B981', fontWeight: 900 }}>
              {activeQuizType === 'preTest' ? gameState.preTestResult?.percentage : gameState.postTestResult?.percentage}%
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => handleResetQuiz(activeQuizType === 'preTest' ? 'postTest' : 'preTest')}
              className="btn-game-secondary"
            >
              <span>Take {activeQuizType === 'preTest' ? 'Post-Test Quiz' : 'Pre-Test Quiz'}</span>
            </button>

            <button
              onClick={onBackToMap}
              className="btn-game-primary"
            >
              <span>RETURN TO GAME MAP 🗺️</span>
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
