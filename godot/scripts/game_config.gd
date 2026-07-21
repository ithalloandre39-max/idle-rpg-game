# ============================================================
# CONFIGURAÇÕES DO JOGO - Godot Engine 4
# ============================================================

extends Node

class_name GameConfig

# Heróis
const HEROES = {
	"guerreiro": {
		"id": "guerreiro",
		"name": "Guerreiro",
		"class": "Tanque",
		"emoji": "🛡️",
		"base_stats": {
			"hp": 150,
			"atk": 8,
			"def": 5,
			"spd": 1.0
		}
	},
	"arqueiro": {
		"id": "arqueiro",
		"name": "Arqueiro",
		"class": "Dano à Distância",
		"emoji": "🏹",
		"base_stats": {
			"hp": 100,
			"atk": 12,
			"def": 2,
			"spd": 1.5
		}
	},
	"mago": {
		"id": "mago",
		"name": "Mago",
		"class": "Mágico",
		"emoji": "✨",
		"base_stats": {
			"hp": 80,
			"atk": 15,
			"def": 0,
			"spd": 2.0
		}
	},
	"ladrao": {
		"id": "ladrao",
		"name": "Ladrão",
		"class": "Crítico",
		"emoji": "🔪",
		"base_stats": {
			"hp": 90,
			"atk": 10,
			"def": 1,
			"spd": 2.5
		}
	}
}

# Inimigos
const ENEMIES = [
	{
		"id": "esqueleto",
		"name": "Esqueleto",
		"emoji": "💀",
		"base_stats": {
			"hp": 30,
			"atk": 2,
			"def": 0
		},
		"gold_reward": 5,
		"scale_multiplier": 1.2
	},
	{
		"id": "goblin",
		"name": "Goblin",
		"emoji": "👹",
		"base_stats": {
			"hp": 40,
			"atk": 3,
			"def": 1
		},
		"gold_reward": 8,
		"scale_multiplier": 1.25
	},
	{
		"id": "orc",
		"name": "Orc",
		"emoji": "👹",
		"base_stats": {
			"hp": 50,
			"atk": 4,
			"def": 2
		},
		"gold_reward": 12,
		"scale_multiplier": 1.3
	},
	{
		"id": "slime",
		"name": "Slime",
		"emoji": "💚",
		"base_stats": {
			"hp": 35,
			"atk": 1,
			"def": 3
		},
		"gold_reward": 6,
		"scale_multiplier": 1.22
	},
	{
		"id": "aranha",
		"name": "Aranha Gigante",
		"emoji": "🕷️",
		"base_stats": {
			"hp": 45,
			"atk": 5,
			"def": 1
		},
		"gold_reward": 15,
		"scale_multiplier": 1.28
	},
	{
		"id": "morcego",
		"name": "Morcego",
		"emoji": "🦇",
		"base_stats": {
			"hp": 25,
			"atk": 3,
			"def": 0
		},
		"gold_reward": 4,
		"scale_multiplier": 1.18
	}
]

# Upgrades
const UPGRADES = [
	{
		"id": "attack-boost",
		"name": "Aumento de Ataque",
		"description": "+2 Ataque",
		"emoji": "⚔️",
		"base_cost": 10,
		"cost_multiplier": 1.5,
		"effect": {"atk": 2}
	},
	{
		"id": "health-boost",
		"name": "Aumento de Vida",
		"description": "+20 HP Máximo",
		"emoji": "❤️",
		"base_cost": 15,
		"cost_multiplier": 1.5,
		"effect": {"hp": 20}
	},
	{
		"id": "defense-boost",
		"name": "Aumento de Defesa",
		"description": "+2 Defesa",
		"emoji": "🛡️",
		"base_cost": 20,
		"cost_multiplier": 1.5,
		"effect": {"def": 2}
	},
	{
		"id": "gold-boost",
		"name": "Aumento de Ouro",
		"description": "+25% Ouro",
		"emoji": "💰",
		"base_cost": 50,
		"cost_multiplier": 1.6,
		"effect": {"gold_multiplier": 1.25}
	}
]

const TURN_DELAY = 1.0  # segundos
const AUTO_SAVE_INTERVAL = 5.0  # segundos

static func get_hero_config(hero_id: String) -> Dictionary:
	return HEROES.get(hero_id, HEROES["guerreiro"])

static func get_enemy_config(enemy_id: String) -> Dictionary:
	for enemy in ENEMIES:
		if enemy["id"] == enemy_id:
			return enemy
	return ENEMIES[0]

static func get_upgrade_config(upgrade_id: String) -> Dictionary:
	for upgrade in UPGRADES:
		if upgrade["id"] == upgrade_id:
			return upgrade
	return {}
