# ============================================================
# GERENCIADOR DE SALVAMENTO - Godot Engine 4
# ============================================================

extends Node

class_name SaveManager

const SAVE_PATH = "user://game_state.json"
const HERO_PATH = "user://selected_hero.txt"

func save_game_state(state: Dictionary) -> bool:
	var json = JSON.stringify(state)
	var file = FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if file == null:
		push_error("Erro ao salvar estado do jogo")
		return false
	
	file.store_string(json)
	return true

func load_game_state() -> Dictionary:
	if not FileAccess.file_exists(SAVE_PATH):
		return {}
	
	var file = FileAccess.open(SAVE_PATH, FileAccess.READ)
	if file == null:
		push_error("Erro ao carregar estado do jogo")
		return {}
	
	var json_string = file.get_as_text()
	var json = JSON.new()
	var error = json.parse(json_string)
	
	if error != OK:
		push_error("Erro ao fazer parse do JSON")
		return {}
	
	return json.data if json.data is Dictionary else {}

func save_selected_hero(hero_id: String) -> bool:
	var file = FileAccess.open(HERO_PATH, FileAccess.WRITE)
	if file == null:
		push_error("Erro ao salvar herói selecionado")
		return false
	
	file.store_string(hero_id)
	return true

func load_selected_hero() -> String:
	if not FileAccess.file_exists(HERO_PATH):
		return "guerreiro"
	
	var file = FileAccess.open(HERO_PATH, FileAccess.READ)
	if file == null:
		return "guerreiro"
	
	return file.get_as_text()

func clear_all_data() -> bool:
	var dir = DirAccess.open("user://")
	if dir:
		dir.remove(SAVE_PATH)
		dir.remove(HERO_PATH)
		return true
	return false
