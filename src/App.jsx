import React, { useState } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { MascotGuide } from './components/common/MascotGuide';
import { LevelCompleteModal } from './components/common/LevelCompleteModal';
import { LandingPage } from './components/landing/LandingPage';
import { WorldMap } from './components/map/WorldMap';
import { WorldDetail } from './components/map/WorldDetail';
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
import { AchievementsPage } from './components/profile/AchievementsPage';
import { Leaderboard } from './components/profile/Leaderboard';
import { SettingsPage } from './components/settings/SettingsPage';
import { HelpPage } from './components/help/HelpPage';
import { WORLDS } from './data/gameData';
import { soundFx } from './utils/audio';

function GameApp() {
  const [currentView, setCurrentView] = useState('landing'); // 'landing' | 'map' | 'world' | 'level' | 'sandbox' | 'assessment' | 'teacher' | 'profile' | 'achievements' | 'leaderboard' | 'settings' | 'help'
  const [selectedWorldId, setSelectedWorldId] = useState('world-1');
  const [activeLevelId, setActiveLevelId] = useState('w1-l1');

  const allLevels = WORLDS.flatMap(w => w.levels);
  const currentLevel = allLevels.find(l => l.id === activeLevelId) || allLevels[0];
  const activeWorld = WORLDS.find(w => w.id === selectedWorldId) || WORLDS[0];

  const handleStartGame = () => {
    setCurrentView('map');
  };

  const handleSelectWorld = (worldId) => {
    setSelectedWorldId(worldId);
    setCurrentView('world');
  };

  const handleSelectLevel = (levelId) => {
    setActiveLevelId(levelId);
    // Track world for this level
    const parentWorld = WORLDS.find(w => w.levels.some(l => l.id === levelId));
    if (parentWorld) setSelectedWorldId(parentWorld.id);
    setCurrentView('level');
  };

  const handleNextLevel = (nextLevelId) => {
    if (nextLevelId) {
      setActiveLevelId(nextLevelId);
      const parentWorld = WORLDS.find(w => w.levels.some(l => l.id === nextLevelId));
      if (parentWorld) setSelectedWorldId(parentWorld.id);
      setCurrentView('level');
    } else {
      setCurrentView('world');
    }
  };

  const handleReplayLevel = () => {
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

    const handleBackToWorld = () => {
      setCurrentView('world');
    };

    if (currentLevel.id.startsWith('w1-')) {
      return <HtmlMiniGames level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    if (currentLevel.id.startsWith('w2-')) {
      return <CssMiniGames level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    if (currentLevel.id.startsWith('w3-')) {
      return <JsMiniGames level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    if (currentLevel.id.startsWith('w4-')) {
      return <BugHunter level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    if (currentLevel.id.startsWith('w5-')) {
      return <WebBuilder level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    if (currentLevel.id.startsWith('w6-')) {
      return <WebMaster level={currentLevel} onBackToMap={handleBackToWorld} />;
    }
    return <HtmlMiniGames level={currentLevel} onBackToMap={handleBackToWorld} />;
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: '30px' }}>
      
      {/* Top Universal Navbar */}
      <Header currentView={currentView} setView={setCurrentView} />

      {/* Main View Router */}
      <main style={{ flex: 1 }}>
        {currentView === 'landing' && (
          <LandingPage 
            onStartGame={handleStartGame} 
            onOpenAssessment={() => setCurrentView('assessment')}
            onOpenHelp={() => setCurrentView('help')}
            onSelectWorld={handleSelectWorld}
          />
        )}

        {currentView === 'map' && (
          <WorldMap 
            onSelectWorld={handleSelectWorld}
            onSelectLevel={handleSelectLevel} 
          />
        )}

        {currentView === 'world' && (
          <WorldDetail 
            worldId={selectedWorldId}
            onBackToMap={() => setCurrentView('map')}
            onSelectLevel={handleSelectLevel}
          />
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
          <StudentProfile 
            onBackToMap={() => setCurrentView('map')}
            onOpenWorld={handleSelectWorld}
            onOpenAchievements={() => setCurrentView('achievements')}
          />
        )}

        {currentView === 'achievements' && (
          <AchievementsPage onBackToMap={() => setCurrentView('map')} />
        )}

        {currentView === 'leaderboard' && (
          <Leaderboard onBackToMap={() => setCurrentView('map')} />
        )}

        {currentView === 'settings' && (
          <SettingsPage onBackToMap={() => setCurrentView('map')} />
        )}

        {currentView === 'help' && (
          <HelpPage 
            onStartGame={handleStartGame}
            onOpenAssessment={() => setCurrentView('assessment')}
          />
        )}
      </main>

      {/* Persistent Mascot Assistant */}
      <MascotGuide />

      {/* Mobile Bottom Navigation */}
      <BottomNav currentView={currentView} setView={setCurrentView} />

      {/* Celebratory Level Complete Modal */}
      <LevelCompleteModal 
        onNextLevel={handleNextLevel}
        onReplay={handleReplayLevel}
        onBackToMap={() => setCurrentView('world')}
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
