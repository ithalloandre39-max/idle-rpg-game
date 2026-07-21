// ============================================================
// CONFIGURAÇÕES DO JOGO - Todos os dados estão aqui
// ============================================================

const GAME_CONFIG = {
  // Heróis disponíveis
  heroes: {
    guerreiro: {
      id: 'guerreiro',
      name: 'Guerreiro',
      class: 'Tanque',
      emoji: '🛡️',
      sprite: 'guerreiro',
      baseStats: {
        hp: 150,
        atk: 8,
        def: 5,
        spd: 1
      },
      upgradeCosts: {
        atk: 10,
        hp: 15,
        def: 12
      }
    },
    arqueiro: {
      id: 'arqueiro',
      name: 'Arqueiro',
      class: 'Dano à Distância',
      emoji: '🏹',
      sprite: 'arqueiro',
      baseStats: {
        hp: 100,
        atk: 12,
        def: 2,
        spd: 1.5
      },
      upgradeCosts: {
        atk: 12,
        hp: 10,
        def: 15
      }
    },
    mago: {
      id: 'mago',
      name: 'Mago',
      class: 'Mágico',
      emoji: '✨',
      sprite: 'mago',
      baseStats: {
        hp: 80,
        atk: 15,
        def: 0,
        spd: 2
      },
      upgradeCosts: {
        atk: 15,
        hp: 8,
        def: 20
      }
    },
    ladrao: {
      id: 'ladrao',
      name: 'Ladrão',
      class: 'Crítico',
      emoji: '🔪',
      sprite: 'ladrao',
      baseStats: {
        hp: 90,
        atk: 10,
        def: 1,
        spd: 2.5
      },
      upgradeCosts: {
        atk: 11,
        hp: 12,
        def: 18
      }
    }
  },

  // Inimigos
  enemies: [
    {
      id: 'esqueleto',
      name: 'Esqueleto',
      emoji: '💀',
      sprite: 'esqueleto',
      baseStats: {
        hp: 30,
        atk: 2,
        def: 0
      },
      goldReward: 5,
      scaleMultiplier: 1.2
    },
    {
      id: 'goblin',
      name: 'Goblin',
      emoji: '👹',
      sprite: 'goblin',
      baseStats: {
        hp: 40,
        atk: 3,
        def: 1
      },
      goldReward: 8,
      scaleMultiplier: 1.25
    },
    {
      id: 'orc',
      name: 'Orc',
      emoji: '👺',
      sprite: 'orc',
      baseStats: {
        hp: 50,
        atk: 4,
        def: 2
      },
      goldReward: 12,
      scaleMultiplier: 1.3
    },
    {
      id: 'slime',
      name: 'Slime',
      emoji: '💚',
      sprite: 'slime',
      baseStats: {
        hp: 35,
        atk: 1,
        def: 3
      },
      goldReward: 6,
      scaleMultiplier: 1.22
    },
    {
      id: 'aranha',
      name: 'Aranha Gigante',
      emoji: '🕷️',
      sprite: 'aranha',
      baseStats: {
        hp: 45,
        atk: 5,
        def: 1
      },
      goldReward: 15,
      scaleMultiplier: 1.28
    },
    {
      id: 'morcego',
      name: 'Morcego',
      emoji: '🦇',
      sprite: 'morcego',
      baseStats: {
        hp: 25,
        atk: 3,
        def: 0
      },
      goldReward: 4,
      scaleMultiplier: 1.18
    }
  ],

  // Upgrades disponíveis
  upgrades: [
    {
      id: 'attack-boost',
      name: 'Aumento de Ataque',
      description: '+2 Ataque',
      emoji: '⚔️',
      baseCost: 10,
      costMultiplier: 1.5,
      effect: { atk: 2 }
    },
    {
      id: 'health-boost',
      name: 'Aumento de Vida',
      description: '+20 HP Máximo',
      emoji: '❤️',
      baseCost: 15,
      costMultiplier: 1.5,
      effect: { hp: 20 }
    },
    {
      id: 'defense-boost',
      name: 'Aumento de Defesa',
      description: '+2 Defesa',
      emoji: '🛡️',
      baseCost: 20,
      costMultiplier: 1.5,
      effect: { def: 2 }
    },
    {
      id: 'gold-boost',
      name: 'Aumento de Ouro',
      description: '+25% Ouro',
      emoji: '🧙',
      baseCost: 50,
      costMultiplier: 1.6,
      effect: { goldMultiplier: 1.25 }
    }
  ],

  // Configurações gerais
  turnDelay: 1000, // ms
  autoSaveInterval: 5000 // ms
};

// Função auxiliar para obter herói por ID
function getHeroConfig(heroId) {
  return GAME_CONFIG.heroes[heroId] || GAME_CONFIG.heroes.guerreiro;
}

// Função auxiliar para obter inimigo por ID
function getEnemyConfig(enemyId) {
  return GAME_CONFIG.enemies.find(e => e.id === enemyId) || GAME_CONFIG.enemies[0];
}

// Função auxiliar para obter upgrade por ID
function getUpgradeConfig(upgradeId) {
  return GAME_CONFIG.upgrades.find(u => u.id === upgradeId) || null;
}
