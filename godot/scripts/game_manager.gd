# ============================================================
# GERENCIADOR DO JOGO - Godot Engine 4
# ============================================================

extends Node

class_name GameManager

var gold: int = 0
var hero: Hero
var enemy: Enemy
var current_turn: String = "hero"
var game_active: bool = true
var battle_log: PackedStringArray = []
var upgrade_purchases: Dictionary = {}
var total_damage_dealt: int = 0
var total_damage_taken: int = 0
var enemies_defeated: int = 0

var turn_timer: Timer
var save_manager: SaveManager

func _ready() -> void:
	save_manager = SaveManager.new()
	
	# Inicializar heróis e inimigos
	hero = Hero.new("guerreiro")
	enemy = Enemy.new(0)
	
	# Carregar estado salvo
	var saved_state = save_manager.load_game_state()
	if saved_state:
		import_state(saved_state)
	
	# Inicializar upgrades
	for upgrade in GameConfig.UPGRADES:
		upgrade_purchases[upgrade["id"]] = 0
	
	# Setup timer para turnos
	turn_timer = $Timer
	turn_timer.timeout.connect(_on_turn_timer_timeout)
	turn_timer.start(GameConfig.TURN_DELAY)
	
	# Setup UI
	_setup_ui()

func _setup_ui() -> void:
	var hero_selection = $CanvasLayer/Control/HeroSelectionPanel
	var game_screen = $CanvasLayer/Control/GameScreen
	var attack_btn = game_screen.get_node("VBoxContainer/Controls/AttackBtn")
	var shop_btn = game_screen.get_node("VBoxContainer/Controls/ShopBtn")
	var change_hero_btn = game_screen.get_node("VBoxContainer/Controls/ChangeHeroBtn")
	
	# Configurar botões
	attack_btn.pressed.connect(_on_attack_button_pressed)
	shop_btn.pressed.connect(_on_shop_button_pressed)
	change_hero_btn.pressed.connect(_on_change_hero_button_pressed)
	
	# Criar cards de heróis
	var hero_grid = hero_selection.get_node("VBoxContainer/HeroGrid")
	for hero_id in GameConfig.HEROES.keys():
		var hero_config = GameConfig.HEROES[hero_id]
		var btn = Button.new()
		btn.text = "%s %s" % [hero_config["emoji"], hero_config["name"]]
		btn.custom_minimum_size = Vector2(120, 80)
		btn.pressed.connect(_on_hero_selected.bindv([hero_id]))
		hero_grid.add_child(btn)

func _on_turn_timer_timeout() -> void:
	execute_game_turn()

func execute_game_turn() -> void:
	if not game_active:
		return
	
	if current_turn == "hero":
		hero_attack()
	else:
		enemy_attack()
	
	update_ui()

func hero_attack() -> void:
	var base_damage = hero.atk
	var variance = int(base_damage * 0.2)
	var damage = max(1, base_damage + randi_range(-variance, variance))
	var mitigated = enemy.take_damage(damage)
	
	total_damage_dealt += mitigated
	log_message("🛡️ Você causou %d de dano!" % mitigated)
	
	if enemy.hp <= 0:
		enemy.hp = 0
		handle_enemy_defeated()
	else:
		current_turn = "enemy"

func enemy_attack() -> void:
	var base_damage = enemy.atk
	var variance = int(base_damage * 0.2)
	var damage = max(1, base_damage + randi_range(-variance, variance))
	var mitigated = hero.take_damage(damage)
	
	total_damage_taken += mitigated
	log_message("👾 Inimigo causou %d de dano!" % mitigated)
	
	if hero.hp <= 0:
		handle_hero_defeated()
	else:
		current_turn = "hero"

func handle_enemy_defeated() -> void:
	var reward = int(enemy.gold_reward * hero.gold_multiplier)
	gold += reward
	enemies_defeated += 1
	log_message("🎉 Inimigo derrotado! +%d 💰" % reward)
	spawn_next_enemy()

func handle_hero_defeated() -> void:
	hero.hp = hero.max_hp
	log_message("☠️ Você foi derrotado! Reiniciando vida...")
	current_turn = "hero"

func spawn_next_enemy() -> void:
	enemy = Enemy.new(enemy.level + 1)
	current_turn = "hero"

func buy_upgrade(upgrade_id: String) -> bool:
	var upgrade = GameConfig.get_upgrade_config(upgrade_id)
	if upgrade.is_empty():
		return false
	
	var purchases = upgrade_purchases.get(upgrade_id, 0)
	var cost = int(upgrade["base_cost"] * pow(upgrade["cost_multiplier"], purchases))
	
	if gold < cost:
		return false
	
	gold -= cost
	upgrade_purchases[upgrade_id] = purchases + 1
	hero.apply_upgrade(upgrade["effect"])
	log_message("✨ %s adquirido!" % upgrade["name"])
	
	return true

func switch_hero(hero_id: String) -> void:
	hero = Hero.new(hero_id)
	hero.hp = hero.max_hp
	current_turn = "hero"
	log_message("🔄 Você mudou para %s!" % hero.config["name"])

func log_message(msg: String) -> void:
	battle_log.append(msg)
	if battle_log.size() > 50:
		battle_log.remove_at(0)

func update_ui() -> void:
	var game_screen = $CanvasLayer/Control/GameScreen
	
	# Header stats
	var gold_label = game_screen.get_node("VBoxContainer/Header/Stats/GoldLabel")
	gold_label.text = "💰 Ouro: %d" % gold
	
	var level_label = game_screen.get_node("VBoxContainer/Header/Stats/LevelLabel")
	level_label.text = "📊 Nível: %d" % enemy.level
	
	# Hero stats
	var hero_name = game_screen.get_node("VBoxContainer/Battlefield/HeroPanel/VBoxContainer/Name")
	hero_name.text = "%s %s" % [hero.config["emoji"], hero.config["name"]]
	
	var hero_hp_label = game_screen.get_node("VBoxContainer/Battlefield/HeroPanel/VBoxContainer/Stats/HP")
	hero_hp_label.text = "HP: %d/%d" % [hero.hp, hero.max_hp]
	
	var hero_atk_label = game_screen.get_node("VBoxContainer/Battlefield/HeroPanel/VBoxContainer/Stats/ATK")
	hero_atk_label.text = "ATK: %d" % hero.atk
	
	var hero_def_label = game_screen.get_node("VBoxContainer/Battlefield/HeroPanel/VBoxContainer/Stats/DEF")
	hero_def_label.text = "DEF: %d" % hero.def
	
	# Enemy stats
	var enemy_name = game_screen.get_node("VBoxContainer/Battlefield/EnemyPanel/VBoxContainer/Name")
	enemy_name.text = "%s %s" % [enemy.config["emoji"], enemy.config["name"]]
	
	var enemy_hp_label = game_screen.get_node("VBoxContainer/Battlefield/EnemyPanel/VBoxContainer/Stats/HP")
	enemy_hp_label.text = "HP: %d/%d" % [enemy.hp, enemy.max_hp]
	
	var enemy_atk_label = game_screen.get_node("VBoxContainer/Battlefield/EnemyPanel/VBoxContainer/Stats/ATK")
	enemy_atk_label.text = "ATK: %d" % enemy.atk
	
	var enemy_level_label = game_screen.get_node("VBoxContainer/Battlefield/EnemyPanel/VBoxContainer/Stats/Level")
	enemy_level_label.text = "Level: %d" % enemy.level
	
	# Battle log
	var log_output = game_screen.get_node("VBoxContainer/LogPanel/LogOutput")
	log_output.clear()
	for msg in battle_log:
		log_output.append_text(msg + "\n")

func _on_hero_selected(hero_id: String) -> void:
	switch_hero(hero_id)
	save_manager.save_selected_hero(hero_id)
	
	var hero_selection = $CanvasLayer/Control/HeroSelectionPanel
	var game_screen = $CanvasLayer/Control/GameScreen
	
	hero_selection.visible = false
	game_screen.visible = true
	
	update_ui()

func _on_attack_button_pressed() -> void:
	execute_game_turn()

func _on_shop_button_pressed() -> void:
	var shop_panel = $CanvasLayer/Control/GameScreen/VBoxContainer/ShopPanel
	shop_panel.visible = !shop_panel.visible

func _on_change_hero_button_pressed() -> void:
	var hero_selection = $CanvasLayer/Control/HeroSelectionPanel
	var game_screen = $CanvasLayer/Control/GameScreen
	
	hero_selection.visible = true
	game_screen.visible = false

func export_state() -> Dictionary:
	return {
		"gold": gold,
		"hero_id": hero.hero_id,
		"enemy_level": enemy.level,
		"hero_stats": {
			"atk": hero.atk,
			"def": hero.def,
			"max_hp": hero.max_hp,
			"gold_multiplier": hero.gold_multiplier
		},
		"upgrade_purchases": upgrade_purchases,
		"stats": {
			"enemies_defeated": enemies_defeated,
			"total_damage_dealt": total_damage_dealt,
			"total_damage_taken": total_damage_taken
		}
	}

func import_state(state: Dictionary) -> void:
	gold = state.get("gold", 0)
	upgrade_purchases = state.get("upgrade_purchases", {})
	total_damage_dealt = state.get("stats", {}).get("total_damage_dealt", 0)
	total_damage_taken = state.get("stats", {}).get("total_damage_taken", 0)
	enemies_defeated = state.get("stats", {}).get("enemies_defeated", 0)
	
	var hero_id = state.get("hero_id", "guerreiro")
	hero = Hero.new(hero_id)
	
	var hero_stats = state.get("hero_stats", {})
	if not hero_stats.is_empty():
		hero.atk = hero_stats.get("atk", hero.atk)
		hero.def = hero_stats.get("def", hero.def)
		hero.max_hp = hero_stats.get("max_hp", hero.max_hp)
		hero.hp = min(hero.hp, hero.max_hp)
		hero.gold_multiplier = hero_stats.get("gold_multiplier", 1.0)
	
	enemy = Enemy.new(state.get("enemy_level", 0))

func _exit_tree() -> void:
	save_manager.save_game_state(export_state())
