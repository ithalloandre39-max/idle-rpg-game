// ============================================================
// LÓGICA DO JOGO - Mecânicas de combate e progressão
// ============================================================

class GameEngine {
  constructor() {
    this.gold = 0;
    this.totalDamageDealt = 0;
    this.totalDamageTaken = 0;
    this.enemiesDefeated = 0;

    this.hero = this.initializeHero('guerreiro');
    this.enemy = this.initializeEnemy(0);

    this.turn = 'hero';
    this.gameActive = true;
    this.battleLog = [];

    this.upgradePurchases = {};
    GAME_CONFIG.upgrades.forEach(upgrade => {
      this.upgradePurchases[upgrade.id] = 0;
    });
  }

  // Inicializa o herói
  initializeHero(heroId) {
    const heroConfig = getHeroConfig(heroId);
    return {
      id: heroId,
      config: heroConfig,
      hp: heroConfig.baseStats.hp,
      maxHp: heroConfig.baseStats.hp,
      atk: heroConfig.baseStats.atk,
      def: heroConfig.baseStats.def,
      spd: heroConfig.baseStats.spd,
      goldMultiplier: 1
    };
  }

  // Inicializa o inimigo
  initializeEnemy(level) {
    const enemyType = GAME_CONFIG.enemies[level % GAME_CONFIG.enemies.length];
    const scaleFactor = Math.pow(enemyType.scaleMultiplier, Math.floor(level / GAME_CONFIG.enemies.length));

    return {
      id: enemyType.id,
      name: enemyType.name,
      emoji: enemyType.emoji,
      sprite: enemyType.sprite,
      level: level,
      baseConfig: enemyType,
      hp: Math.floor(enemyType.baseStats.hp * scaleFactor),
      maxHp: Math.floor(enemyType.baseStats.hp * scaleFactor),
      atk: Math.floor(enemyType.baseStats.atk * scaleFactor),
      def: Math.floor(enemyType.baseStats.def * scaleFactor),
      goldReward: Math.floor(enemyType.goldReward * scaleFactor)
    };
  }

  // Executa um turno
  executeGameTurn() {
    if (!this.gameActive) return;

    if (this.turn === 'hero') {
      this.heroAttack();
    } else {
      this.enemyAttack();
    }
  }

  // Ataque do herói
  heroAttack() {
    const baseDamage = this.hero.atk;
    const variance = Math.floor(baseDamage * 0.2);
    const damage = Math.max(1, baseDamage + Math.floor(Math.random() * variance) - Math.floor(variance / 2));
    const mitigatedDamage = Math.max(1, damage - Math.floor(this.enemy.def * 0.5));

    this.enemy.hp -= mitigatedDamage;
    this.totalDamageDealt += mitigatedDamage;

    this.logMessage(`🛡️ Você causou <b>${mitigatedDamage}</b> de dano!`);

    if (this.enemy.hp <= 0) {
      this.enemy.hp = 0;
      this.handleEnemyDefeated();
    } else {
      this.turn = 'enemy';
    }
  }

  // Ataque do inimigo
  enemyAttack() {
    const baseDamage = this.enemy.atk;
    const variance = Math.floor(baseDamage * 0.2);
    const damage = Math.max(1, baseDamage + Math.floor(Math.random() * variance) - Math.floor(variance / 2));
    const mitigatedDamage = Math.max(1, damage - Math.floor(this.hero.def * 0.5));

    this.hero.hp -= mitigatedDamage;
    this.totalDamageTaken += mitigatedDamage;

    this.logMessage(`👾 Inimigo causou <b>${mitigatedDamage}</b> de dano!`);

    if (this.hero.hp <= 0) {
      this.handleHeroDefeated();
    } else {
      this.turn = 'hero';
    }
  }

  // Quando o inimigo é derrotado
  handleEnemyDefeated() {
    const reward = Math.floor(this.enemy.goldReward * this.hero.goldMultiplier);
    this.gold += reward;
    this.enemiesDefeated++;
    this.logMessage(`🎉 Inimigo derrotado! +${reward} 🧙`);
    this.spawnNextEnemy();
  }

  // Quando o herói é derrotado
  handleHeroDefeated() {
    this.hero.hp = this.hero.maxHp;
    this.logMessage(`☠️ Você foi derrotado! Reiniciando vida...`);
    this.turn = 'hero';
  }

  // Próximo inimigo
  spawnNextEnemy() {
    this.enemy = this.initializeEnemy(this.enemy.level + 1);
    this.turn = 'hero';
  }

  // Compra um upgrade
  buyUpgrade(upgradeId) {
    const upgrade = getUpgradeConfig(upgradeId);
    if (!upgrade) return false;

    const purchases = this.upgradePurchases[upgradeId] || 0;
    const cost = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, purchases));

    if (this.gold < cost) {
      return false;
    }

    this.gold -= cost;
    this.upgradePurchases[upgradeId] = purchases + 1;

    // Aplicar efeito
    if (upgrade.effect.atk) this.hero.atk += upgrade.effect.atk;
    if (upgrade.effect.hp) {
      this.hero.maxHp += upgrade.effect.hp;
      this.hero.hp += upgrade.effect.hp;
    }
    if (upgrade.effect.def) this.hero.def += upgrade.effect.def;
    if (upgrade.effect.goldMultiplier) this.hero.goldMultiplier = upgrade.effect.goldMultiplier;

    this.logMessage(`✨ ${upgrade.name} adquirido!`);
    return true;
  }

  // Muda de herói
  switchHero(heroId) {
    const oldHeroId = this.hero.id;
    
    // Salvar stats do herói antigo antes de trocar
    const savedState = {
      heroId: this.hero.id,
      stats: {
        atk: this.hero.atk,
        def: this.hero.def,
        maxHp: this.hero.maxHp,
        goldMultiplier: this.hero.goldMultiplier
      }
    };

    // Inicializar novo herói
    this.hero = this.initializeHero(heroId);
    this.hero.hp = this.hero.maxHp;
    this.turn = 'hero';

    this.logMessage(`🔄 Você mudou para ${this.hero.config.name}!`);
  }

  // Log de mensagens
  logMessage(msg) {
    this.battleLog.push(msg);
    if (this.battleLog.length > 50) {
      this.battleLog.shift();
    }
  }

  // Retorna estado para UI
  getState() {
    return {
      gold: this.gold,
      hero: {
        name: this.hero.config.name,
        emoji: this.hero.config.emoji,
        sprite: this.hero.config.sprite,
        hp: Math.max(0, this.hero.hp),
        maxHp: this.hero.maxHp,
        atk: this.hero.atk,
        def: this.hero.def
      },
      enemy: {
        name: this.enemy.name,
        emoji: this.enemy.emoji,
        sprite: this.enemy.sprite,
        hp: Math.max(0, this.enemy.hp),
        maxHp: this.enemy.maxHp,
        atk: this.enemy.atk,
        level: this.enemy.level
      },
      log: this.battleLog,
      upgradeCosts: this.getUpgradeCosts(),
      stats: {
        enemiesDefeated: this.enemiesDefeated,
        totalDamageDealt: this.totalDamageDealt,
        totalDamageTaken: this.totalDamageTaken
      }
    };
  }

  // Custos atualizados de upgrades
  getUpgradeCosts() {
    const costs = {};
    GAME_CONFIG.upgrades.forEach(upgrade => {
      const purchases = this.upgradePurchases[upgrade.id] || 0;
      costs[upgrade.id] = Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, purchases));
    });
    return costs;
  }

  // Exporta estado para salvar
  exportState() {
    return {
      gold: this.gold,
      heroId: this.hero.id,
      enemyLevel: this.enemy.level,
      heroStats: {
        atk: this.hero.atk,
        def: this.hero.def,
        maxHp: this.hero.maxHp,
        goldMultiplier: this.hero.goldMultiplier
      },
      upgradePurchases: this.upgradePurchases,
      stats: {
        enemiesDefeated: this.enemiesDefeated,
        totalDamageDealt: this.totalDamageDealt,
        totalDamageTaken: this.totalDamageTaken
      }
    };
  }

  // Importa estado salvo
  importState(state) {
    if (!state) return;

    this.gold = state.gold || 0;
    this.upgradePurchases = state.upgradePurchases || {};
    this.totalDamageDealt = state.stats?.totalDamageDealt || 0;
    this.totalDamageTaken = state.stats?.totalDamageTaken || 0;
    this.enemiesDefeated = state.stats?.enemiesDefeated || 0;

    this.hero = this.initializeHero(state.heroId || 'guerreiro');
    if (state.heroStats) {
      this.hero.atk = state.heroStats.atk;
      this.hero.def = state.heroStats.def;
      this.hero.maxHp = state.heroStats.maxHp;
      this.hero.hp = Math.min(this.hero.hp, this.hero.maxHp);
      this.hero.goldMultiplier = state.heroStats.goldMultiplier || 1;
    }

    this.enemy = this.initializeEnemy(state.enemyLevel || 0);
  }
}
