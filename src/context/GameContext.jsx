import React, { createContext, useContext, useState, useEffect } from 'react';
import { WORLDS, BADGES } from '../data/gameData';
import { soundFx } from '../utils/audio';
import confetti from 'canvas-confetti';

const GameContext = createContext();

const STORAGE_KEY = 'codexperiment_save_v1';

const INITIAL_STATE = {
  playerName: 'Cosmic Cadet',
  avatar: '🤖',
  rank: 'HTML Novice',
  level: 1,
  xp: 0,
  coins: 120, // Starting booster coins
  stars: 0,
  streak: 1,
  completedLevels: {}, // { [levelId]: { stars: 3, xp: 100, completedAt: '...' } }
  unlockedLevels: ['w1-l1'],
  unlockedBadges: ['badge-first-step'],
  soundEnabled: true,
  activeWorldId: 'world-1',
  hintsUsedCount: {}, // { [levelId]: number }
  preTestResult: null, // { score: 2, total: 5, date: '...' }
  postTestResult: null, // { score: 5, total: 5, date: '...' }
  createdProjects: [] // Web Builder projects saved by user
};

export const GameProvider = ({ children }) => {
  const [gameState, setGameState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...INITIAL_STATE, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Failed to load saved game state', e);
    }
    return INITIAL_STATE;
  });

  const [activeModal, setActiveModal] = useState(null); // 'level-complete' | 'badge-unlocked' | 'hint'
  const [modalPayload, setModalPayload] = useState(null);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } catch (e) {
      console.error('Failed to save game state', e);
    }
  }, [gameState]);

  // Sync sound engine
  useEffect(() => {
    soundFx.toggleSound(gameState.soundEnabled);
  }, [gameState.soundEnabled]);

  const toggleSound = () => {
    setGameState(prev => {
      const next = !prev.soundEnabled;
      soundFx.toggleSound(next);
      if (next) soundFx.playClick();
      return { ...prev, soundEnabled: next };
    });
  };

  const updateProfile = (name, avatar) => {
    soundFx.playClick();
    setGameState(prev => ({
      ...prev,
      playerName: name || prev.playerName,
      avatar: avatar || prev.avatar
    }));
  };

  const getXpForNextLevel = (lvl) => {
    return lvl * 250;
  };

  // Helper to find next level in sequence
  const getNextLevelId = (currentLevelId) => {
    const allLevels = WORLDS.flatMap(w => w.levels);
    const currentIndex = allLevels.findIndex(l => l.id === currentLevelId);
    if (currentIndex !== -1 && currentIndex + 1 < allLevels.length) {
      return allLevels[currentIndex + 1].id;
    }
    return null;
  };

  // Trigger celebration confetti
  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00D2FF', '#FF6B35', '#FFD700', '#A855F7', '#10B981']
    });
  };

  // Complete a level
  const completeLevel = (levelId, starsEarned = 3, bonusXp = 0, bonusCoins = 0, badgeToUnlock = null) => {
    // Find level metadata
    const allLevels = WORLDS.flatMap(w => w.levels);
    const levelMeta = allLevels.find(l => l.id === levelId);

    const baseXP = levelMeta?.xpReward || 100;
    const baseCoins = levelMeta?.coinReward || 40;
    const totalXP = baseXP + bonusXp;
    const totalCoins = baseCoins + bonusCoins;

    let leveledUp = false;
    let newLevel = gameState.level;
    let newXp = gameState.xp + totalXP;
    let nextLvlReq = getXpForNextLevel(newLevel);

    while (newXp >= nextLvlReq) {
      newXp -= nextLvlReq;
      newLevel += 1;
      leveledUp = true;
      nextLvlReq = getXpForNextLevel(newLevel);
    }

    const nextLevelId = getNextLevelId(levelId);
    const updatedUnlocked = new Set([...gameState.unlockedLevels]);
    if (nextLevelId) {
      updatedUnlocked.add(nextLevelId);
    }

    const updatedBadges = new Set([...gameState.unlockedBadges]);
    if (badgeToUnlock) {
      updatedBadges.add(badgeToUnlock);
    }
    if (levelMeta?.badgeUnlocked) {
      updatedBadges.add(levelMeta.badgeUnlocked);
    }

    // Rank titles based on level
    let rankTitle = 'HTML Novice';
    if (newLevel >= 2) rankTitle = 'HTML Lab Apprentice';
    if (newLevel >= 3) rankTitle = 'CSS Stylist';
    if (newLevel >= 4) rankTitle = 'JS Sorcerer';
    if (newLevel >= 5) rankTitle = 'Bug Exterminator';
    if (newLevel >= 6) rankTitle = 'Master Web Architect';

    setGameState(prev => ({
      ...prev,
      level: newLevel,
      rank: rankTitle,
      xp: newXp,
      coins: prev.coins + totalCoins,
      stars: prev.stars + starsEarned,
      completedLevels: {
        ...prev.completedLevels,
        [levelId]: {
          stars: Math.max(prev.completedLevels[levelId]?.stars || 0, starsEarned),
          xp: totalXP,
          completedAt: new Date().toISOString()
        }
      },
      unlockedLevels: Array.from(updatedUnlocked),
      unlockedBadges: Array.from(updatedBadges)
    }));

    // Trigger visual and audio rewards
    if (leveledUp) {
      soundFx.playLevelUp();
    } else {
      soundFx.playSuccess();
    }
    triggerConfetti();

    // Show completion modal
    setModalPayload({
      levelId,
      levelTitle: levelMeta?.title || 'Level',
      stars: starsEarned,
      xpEarned: totalXP,
      coinsEarned: totalCoins,
      nextLevelId,
      leveledUp,
      newLevel,
      badgeUnlocked: badgeToUnlock || levelMeta?.badgeUnlocked
    });
    setActiveModal('level-complete');
  };

  // Deduct coins to view a hint
  const useHint = (levelId, hintIndex, coinCost = 10) => {
    if (gameState.coins < coinCost) {
      soundFx.playError();
      return false;
    }
    soundFx.playHint();
    setGameState(prev => ({
      ...prev,
      coins: Math.max(0, prev.coins - coinCost),
      hintsUsedCount: {
        ...prev.hintsUsedCount,
        [levelId]: (prev.hintsUsedCount[levelId] || 0) + 1
      }
    }));
    return true;
  };

  // Submit Pre-Test CEP
  const submitPreTest = (score, total) => {
    soundFx.playSuccess();
    triggerConfetti();
    setGameState(prev => ({
      ...prev,
      coins: prev.coins + 50,
      xp: prev.xp + 100,
      preTestResult: {
        score,
        total,
        percentage: Math.round((score / total) * 100),
        date: new Date().toLocaleDateString()
      }
    }));
  };

  // Submit Post-Test CEP
  const submitPostTest = (score, total) => {
    soundFx.playLevelUp();
    triggerConfetti();
    setGameState(prev => ({
      ...prev,
      coins: prev.coins + 100,
      xp: prev.xp + 200,
      postTestResult: {
        score,
        total,
        percentage: Math.round((score / total) * 100),
        date: new Date().toLocaleDateString()
      }
    }));
  };

  // Save student web builder project
  const saveProject = (title, html, css, js) => {
    soundFx.playCoin();
    setGameState(prev => ({
      ...prev,
      createdProjects: [
        ...prev.createdProjects,
        { id: Date.now().toString(), title, html, css, js, date: new Date().toLocaleDateString() }
      ]
    }));
  };

  // Cheat unlock (for demoing / testing)
  const unlockAllLevels = () => {
    const allLevelIds = WORLDS.flatMap(w => w.levels.map(l => l.id));
    const allBadgeIds = BADGES.map(b => b.id);
    setGameState(prev => ({
      ...prev,
      level: 6,
      rank: 'Master Web Architect',
      coins: prev.coins + 500,
      xp: 450,
      unlockedLevels: allLevelIds,
      unlockedBadges: allBadgeIds
    }));
    soundFx.playSuccess();
  };

  const resetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setGameState(INITIAL_STATE);
    soundFx.playClick();
  };

  const closeModal = () => {
    setActiveModal(null);
    setModalPayload(null);
  };

  const setActiveWorld = (worldId) => {
    setGameState(prev => ({ ...prev, activeWorldId: worldId }));
  };

  return (
    <GameContext.Provider
      value={{
        gameState,
        activeModal,
        modalPayload,
        closeModal,
        completeLevel,
        useHint,
        updateProfile,
        toggleSound,
        submitPreTest,
        submitPostTest,
        saveProject,
        unlockAllLevels,
        resetProgress,
        setActiveWorld,
        getXpForNextLevel
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
