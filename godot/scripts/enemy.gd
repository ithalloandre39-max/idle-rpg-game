# ============================================================
# CLASSE INIMIGO - Godot Engine 4
# ============================================================

extends Node

class_name Enemy

var enemy_id: String
var level: int
var config: Dictionary
var hp: int
var max_hp: int
var atk: int
var def: int
var gold_reward: int

func _init(level: int) -> void:
	self.level = level
	var enemy_type_idx = level % GameConfig.ENEMIES.size()
	config = GameConfig.ENEMIES[enemy_type_idx]
	enemy_id = config["id"]
	
	var scale_factor = pow(config["scale_multiplier"], \
		float(level) / float(GameConfig.ENEMIES.size()))
	
	var base_stats = config["base_stats"]
	max_hp = int(base_stats["hp"] * scale_factor)
	hp = max_hp
	atk = int(base_stats["atk"] * scale_factor)
	def = int(base_stats["def"] * scale_factor)
	gold_reward = int(config["gold_reward"] * scale_factor)

func take_damage(damage: int) -> int:
	var mitigated = max(1, damage - int(def * 0.5))
	hp -= mitigated
	hp = max(0, hp)
	return mitigated

func get_attack_damage() -> int:
	var variance = int(atk * 0.2)
	return max(1, atk + randi_range(-variance, variance))

func get_state() -> Dictionary:
	return {
		"name": config["name"],
		"emoji": config["emoji"],
		"hp": hp,
		"max_hp": max_hp,
		"atk": atk,
		"level": level
	}
