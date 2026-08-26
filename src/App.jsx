import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/common/Header';
import { MascotGuide } from './components/common/MascotGuide';
import { LevelCompleteModal } from './components/common/LevelCompleteModal';
import { LandingPage } from './components/landing/LandingPage';
import { WorldMap } from './components/map/WorldMap';
import { HtmlMiniGames } from './components/levels/HtmlMiniGames';
import { CssMiniGames } from './components/levels/CssMiniGames';
import { JsMiniGames } from './components/levels/JsMiniGames';
import { BugHunter } from './components/levels/BugHunter';
import { WebBuilder } from './components/levels/WebBuilder';
import { WebMaster } from './components/levels/WebMaster';
import { FreePlaySandbox } from './components/sandbox/FreePlaySandbox';
import { AssessmentQuiz } from './components/assessment/AssessmentQuiz';
import { TeacherDashboard } from './components/teacher/TeacherDashboard';
import { StudentProfile } from './components/profile/StudentProfile';
import { Leaderboard } from './components/profile/Leaderboard';
import { WORLDS } from './data/gameData';
import { soundFx } from './utils/audio';

function GameApp() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'map' | 'level' | 'sandbox' | 'assessment' | 'teacher' | 'profile' | 'leaderboard'
  const [activeLevelId, setActiveLevelId] = useState(null);

  const allLevels = WORLDS.flatMap(w => w.levels);
  const currentLevel = allLevels.find(l => l.id === activeLevelId) || allLevels[0];

  const handleStartGame = () => {
    setCurrentView('map');
  };

  const handleSelectLevel = (levelId) => {
    setActiveLevelId(levelId);
    setCurrentView('level');
  };

  const handleNextLevel = (nextLevelId) => {
    if (nextLevelId) {
      setActiveLevelId(nextLevelId);
      setCurrentView('level');
    } else {
      setCurrentView('map');
    }
  };

  const handleReplayLevel = () => {
    // Re-render current level
    const currentId = activeLevelId;
    setActiveLevelId(null);
    setTimeout(() => {
      setActiveLevelId(currentId);
      setCurrentView('level');
    }, 50);
  };

  // Render current world level runner
  const renderLevelRunner = () => {
    if (!currentLevel) return null;

    if (currentLevel.id.startsWith('w1-')) {
      return <HtmlMiniGames level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    if (currentLevel.id.startsWith('w2-')) {
      return <CssMiniGames level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    if (currentLevel.id.startsWith('w3-')) {
      return <JsMiniGames level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    if (currentLevel.id.startsWith('w4-')) {
      return <BugHunter level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    if (currentLevel.id.startsWith('w5-')) {
      return <WebBuilder level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    if (currentLevel.id.startsWith('w6-')) {
      return <WebMaster level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
    }
    return <HtmlMiniGames level={currentLevel} onBackToMap={() => setCurrentView('map')} />;
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Universal Navbar */}
      <Header currentView={currentView} setView={setCurrentView} />

      {/* Main View Router */}
      <main style={{ flex: 1 }}>
        {currentView === 'landing' && (
          <LandingPage 
            onStartGame={handleStartGame} 
            onOpenAssessment={() => setCurrentView('assessment')}
          />
        )}

        {currentView === 'map' && (
          <WorldMap onSelectLevel={handleSelectLevel} />
        )}

        {currentView === 'level' && renderLevelRunner()}

        {currentView === 'sandbox' && (
          <FreePlaySandbox />
        )}

        {currentView === 'assessment' && (
          <AssessmentQuiz 
            onFinishAssessment={() => setCurrentView('map')} 
            onBackToMap={() => setCurrentView('map')}
          />
        )}

        {currentView === 'teacher' && (
          <TeacherDashboard />
        )}

        {currentView === 'profile' && (
          <StudentProfile onBackToMap={() => setCurrentView('map')} />
        )}

        {currentView === 'leaderboard' && (
          <Leaderboard onBackToMap={() => setCurrentView('map')} />
        )}
      </main>

      {/* Persistent Mascot Assistant */}
      <MascotGuide />

      {/* Celebratory Level Complete Modal */}
      <LevelCompleteModal 
        onNextLevel={handleNextLevel}
        onReplay={handleReplayLevel}
        onBackToMap={() => setCurrentView('map')}
      />

    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameApp />
    </GameProvider>
  );
}
