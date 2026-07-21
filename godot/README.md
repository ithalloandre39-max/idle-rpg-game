# ⚔️ Idle RPG Turnos - Godot Engine 4

Porta completa do jogo Idle RPG em Godot Engine 4.

## 📁 Estrutura do Projeto

```
godot/
├── project.godot                 # Configuração do projeto
├── scenes/
│   └── main.tscn                # Cena principal (UI)
├── scripts/
│   ├── game_config.gd           # Configurações e dados do jogo
│   ├── game_manager.gd          # Gerenciador principal
│   ├── hero.gd                  # Classe do herói
│   ├── enemy.gd                 # Classe do inimigo
│   └── save_manager.gd          # Sistema de salvamento
└── README.md
```

## 🚀 Como Executar

1. Abra o Godot Engine 4
2. Clique em "Import Project"
3. Navegue até a pasta `godot/`
4. Clique em "Import & Edit"
5. Pressione F5 ou clique em "Run" para iniciar o jogo

## 🎮 Funcionalidades

✅ **Seleção de Heróis**: 4 heróis com diferentes stats  
✅ **Combate Turn-Based**: Hero vs Enemies  
✅ **Sistema de Upgrades**: 4 tipos de melhorias  
✅ **Persistência**: Jogo salvo automaticamente  
✅ **6 Inimigos**: Com dificuldade escalável  
✅ **Log de Batalha**: Histórico de ações  

## 📊 Classes

### Hero (hero.gd)
- Gerencia stats do herói
- Sistema de dano e cura
- Aplicação de upgrades

### Enemy (enemy.gd)
- Geração dinâmica baseada em nível
- Escalamento de dificuldade
- Cálculo de recompensas

### GameManager (game_manager.gd)
- Loop principal do jogo
- Lógica de combate
- Gerenciamento de UI
- Salvamento de estado

### SaveManager (save_manager.gd)
- Persistência de dados em JSON
- Carregamento de estado salvo

## 🎨 Configuração

Todas as configurações estão em `scripts/game_config.gd`:
- Dados dos heróis
- Inimigos e seus stats
- Upgrades e custos
- Tempos de turno

## 💾 Salvamento

O jogo salva automaticamente em:
- `user://game_state.json` - Estado completo do jogo
- `user://selected_hero.txt` - Herói selecionado

## 🔧 Desenvolvimento

Para adicionar novos:

**Herói**:
```gdscript
const HEROES = {
    "novo_heroi": {
        "name": "Nome",
        "base_stats": { "hp": 100, "atk": 10, "def": 5 }
    }
}
```

**Inimigo**:
```gdscript
const ENEMIES = [
    {
        "name": "Nome",
        "base_stats": { "hp": 30, "atk": 5 },
        "gold_reward": 10
    }
]
```

**Upgrade**:
```gdscript
const UPGRADES = [
    {
        "name": "Novo Upgrade",
        "base_cost": 20,
        "effect": { "atk": 3 }
    }
]
```

## 📝 License

MIT - Sinta-se livre para usar e modificar!
