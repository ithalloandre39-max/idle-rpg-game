// ============================================================
// SISTEMA DE PERSISTÊNCIA - Salva o progresso no localStorage
// ============================================================

const STORAGE_KEYS = {
  GAME_STATE: 'idle-rpg-game-state',
  HERO_SELECTED: 'idle-rpg-hero-selected'
};

const GameStorage = {
  // Salva o estado completo do jogo
  saveGameState(gameState) {
    try {
      localStorage.setItem(STORAGE_KEYS.GAME_STATE, JSON.stringify(gameState));
    } catch (e) {
      console.warn('Falha ao salvar estado do jogo:', e);
    }
  },

  // Carrega o estado do jogo
  loadGameState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.GAME_STATE);
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.warn('Falha ao carregar estado do jogo:', e);
      return null;
    }
  },

  // Salva o herói selecionado
  saveSelectedHero(heroId) {
    try {
      localStorage.setItem(STORAGE_KEYS.HERO_SELECTED, heroId);
    } catch (e) {
      console.warn('Falha ao salvar herói:', e);
    }
  },

  // Carrega o herói selecionado
  loadSelectedHero() {
    try {
      return localStorage.getItem(STORAGE_KEYS.HERO_SELECTED) || 'guerreiro';
    } catch (e) {
      return 'guerreiro';
    }
  },

  // Limpa todos os dados
  clearAllData() {
    try {
      localStorage.removeItem(STORAGE_KEYS.GAME_STATE);
      localStorage.removeItem(STORAGE_KEYS.HERO_SELECTED);
    } catch (e) {
      console.warn('Falha ao limpar dados:', e);
    }
  }
};
