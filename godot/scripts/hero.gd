# ============================================================
# CLASSE HERÓI - Godot Engine 4
# ============================================================

extends Node

class_name Hero

var hero_id: String
var config: Dictionary
var hp: int
var max_hp: int
var atk: int
var def: int
var spd: float
var gold_multiplier: float = 1.0

func _init(id: String) -> void:
	hero_id = id
	config = GameConfig.get_hero_config(id)
	init_stats()

func init_stats() -> void:
	var stats = config["base_stats"]
	max_hp = stats["hp"]
	hp = max_hp
	atk = stats["atk"]
	def = stats["def"]
	spd = stats["spd"]

gold_multiplier = 1.0

func take_damage(damage: int) -> int:
	var mitigated = max(1, damage - int(def * 0.5))
	hp -= mitigated
	hp = max(0, hp)
	return mitigated

func heal(amount: int) -> void:
	hp = min(max_hp, hp + amount)

func apply_upgrade(upgrade: Dictionary) -> void:
	if upgrade.has("atk"):
		atk += upgrade["atk"]
	if upgrade.has("hp"):
		max_hp += upgrade["hp"]
		hp += upgrade["hp"]
	if upgrade.has("def"):
		def += upgrade["def"]
	if upgrade.has("gold_multiplier"):
		gold_multiplier = upgrade["gold_multiplier"]

func get_state() -> Dictionary:
	return {
		"name": config["name"],
		"emoji": config["emoji"],
		"hp": hp,
		"max_hp": max_hp,
		"atk": atk,
		"def": def
	}
