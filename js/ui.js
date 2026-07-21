// ============================================================
// INTERFACE DO USUÁRIO - Renderização e eventos
// ============================================================

class GameUI {
  constructor(gameEngine) {
    this.game = gameEngine;
    this.shopVisible = false;
  }

  // Inicializa a interface
  init() {
    this.renderHeroSelection();
  }

  // Renderiza a tela de seleção de herói
  renderHeroSelection() {
    const modal = document.getElementById('hero-selection');
    const grid = modal.querySelector('.hero-grid');
    grid.innerHTML = '';

    Object.values(GAME_CONFIG.heroes).forEach(hero => {
      const card = document.createElement('div');
      card.className = 'hero-card';
      card.onclick = () => this.selectHero(hero.id);
      card.innerHTML = `
        <div class="hero-card-sprite" style="background-image: linear-gradient(135deg, #${Math.floor(Math.random()*16777215).toString(16)}, #${Math.floor(Math.random()*16777215).toString(16)})"></div>
        <div class="hero-card-name">${hero.emoji} ${hero.name}</div>
        <div class="hero-card-class">${hero.class}</div>
      `;
      grid.appendChild(card);
    });
  }

  // Seleciona um herói
  selectHero(heroId) {
    this.game.switchHero(heroId);
    GameStorage.saveSelectedHero(heroId);
    this.showGameScreen();
  }

  // Mostra a tela do jogo
  showGameScreen() {
    document.getElementById('hero-selection').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    this.render();
  }

  // Renderiza a interface completa
  render() {
    const state = this.game.getState();
    this.updateStats(state);
    this.updateLog(state.log);
    this.renderUpgrades();
  }

  // Atualiza as estatísticas na tela
  updateStats(state) {
    // Ouro
    document.getElementById('gold').textContent = state.gold;
    document.getElementById('level').textContent = state.enemy.level;

    // Herói
    document.getElementById('hero-name').textContent = state.hero.emoji + ' ' + state.hero.name;
    document.getElementById('hero-hp').textContent = state.hero.hp;
    document.getElementById('hero-hp-text').textContent = `${state.hero.hp}/${state.hero.maxHp}`;
    document.getElementById('hero-atk').textContent = state.hero.atk;
    document.getElementById('hero-def').textContent = state.hero.def;
    const heroHpPercent = (state.hero.hp / state.hero.maxHp) * 100;
    document.getElementById('hero-hp-fill').style.width = heroHpPercent + '%';

    // Inimigo
    document.getElementById('enemy-name').textContent = state.enemy.emoji + ' ' + state.enemy.name;
    document.getElementById('enemy-hp').textContent = state.enemy.hp;
    document.getElementById('enemy-hp-text').textContent = `${state.enemy.hp}/${state.enemy.maxHp}`;
    document.getElementById('enemy-atk').textContent = state.enemy.atk;
    document.getElementById('enemy-level').textContent = state.enemy.level;
    const enemyHpPercent = (state.enemy.hp / state.enemy.maxHp) * 100;
    document.getElementById('enemy-hp-fill').style.width = enemyHpPercent + '%';

    // Sprites
    const heroSprite = document.getElementById('hero-sprite');
    heroSprite.className = `sprite hero-sprite ${state.hero.sprite}`;
    const enemySprite = document.getElementById('enemy-sprite');
    enemySprite.className = `sprite enemy-sprite ${state.enemy.sprite}`;
  }

  // Atualiza o log de batalha
  updateLog(logMessages) {
    const logDiv = document.getElementById('log');
    logDiv.innerHTML = logMessages.map(msg => `<div>${msg}</div>`).join('');
    logDiv.scrollTop = logDiv.scrollHeight;
  }

  // Renderiza os upgrades da loja
  renderUpgrades() {
    const shop = document.getElementById('shop');
    const grid = shop.querySelector('.shop-grid');
    grid.innerHTML = '';

    const costs = this.game.getUpgradeCosts();

    GAME_CONFIG.upgrades.forEach(upgrade => {
      const cost = costs[upgrade.id];
      const item = document.createElement('div');
      item.className = 'shop-item';
      item.onclick = () => this.buyUpgrade(upgrade.id);
      item.innerHTML = `
        <div style="font-size: 2em; margin-bottom: 8px;">${upgrade.emoji}</div>
        <div class="shop-item-name">${upgrade.name}</div>
        <div class="shop-item-desc">${upgrade.description}</div>
        <div class="shop-item-cost">Custo: ${cost} 🧙</div>
      `;
      grid.appendChild(item);
    });
  }

  // Compra um upgrade
  buyUpgrade(upgradeId) {
    if (this.game.buyUpgrade(upgradeId)) {
      this.render();
    } else {
      alert('Você não tem ouro suficiente!');
    }
  }

  // Alterna visibilidade da loja
  toggleShop() {
    this.shopVisible = !this.shopVisible;
    const shop = document.getElementById('shop');
    if (this.shopVisible) {
      shop.classList.remove('hidden');
    } else {
      shop.classList.add('hidden');
    }
  }

  // Muda de herói
  changeHero() {
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('hero-selection').classList.remove('hidden');
  }
}
