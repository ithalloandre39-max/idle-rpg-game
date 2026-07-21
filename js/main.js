// ============================================================
// ARQUIVO PRINCIPAL - Inicialização do jogo
// ============================================================

let gameEngine;
let gameUI;
let gameLoopInterval;
let autoSaveInterval;

// Funções globais para os botões
function attackNow() {
  gameEngine.executeGameTurn();
  gameUI.render();
}

function toggleShop() {
  gameUI.toggleShop();
}

function changeHero() {
  gameUI.changeHero();
}

// Inicializa o jogo
function initGame() {
  // Criar engine e UI
  gameEngine = new GameEngine();
  gameUI = new GameUI(gameEngine);

  // Carregar estado salvo
  const savedState = GameStorage.loadGameState();
  if (savedState) {
    gameEngine.importState(savedState);
  }

  // Mostrar seleção de herói
  gameUI.init();

  // Game loop automático
  gameLoopInterval = setInterval(() => {
    gameEngine.executeGameTurn();
    gameUI.render();
  }, GAME_CONFIG.turnDelay);

  // Auto-save
  autoSaveInterval = setInterval(() => {
    GameStorage.saveGameState(gameEngine.exportState());
  }, GAME_CONFIG.autoSaveInterval);
}

// Inicia o jogo quando a página carrega
window.addEventListener('DOMContentLoaded', initGame);

// Salva antes de fechar
window.addEventListener('beforeunload', () => {
  if (gameEngine) {
    GameStorage.saveGameState(gameEngine.exportState());
  }
});
