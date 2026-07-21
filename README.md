# ⚔️ Idle RPG Turnos

Um jogo idle RPG baseado em turnos com sistema de combate, upgrades e progressão.

## 🎮 Características

- **Combate em Turnos**: Hero vs Inimigos com sistema turn-based
- **Múltiplos Heróis**: Escolha entre Guerreiro, Arqueiro, Mago, Ladrão
- **Inimigos Variados**: 6+ tipos de inimigos com escalas de dificuldade
- **Sistema de Equipamentos**: Armas e armaduras para aumentar stats
- **Habilidades Especiais**: Ataques especiais e magia
- **Shop de Upgrades**: Melhorias de ataque, vida e defesa
- **Progressão Exponencial**: Cada inimigo fica mais forte
- **Persistência**: Jogo salvo automaticamente no localStorage

## 📁 Estrutura do Projeto

```
idle-rpg-game/
├── index.html              # Arquivo principal
├── README.md              # Este arquivo
├── css/
│   ├── style.css          # Estilos gerais
│   └── sprites.css        # Estilos dos sprites
├── js/
│   ├── main.js            # Ponto de entrada
│   ├── game.js            # Lógica do jogo
│   ├── ui.js              # Interface do usuário
│   ├── config.js          # Configurações e dados
│   └── storage.js         # Persistência de dados
└── assets/
    ├── sprites/           # Sprites e imagens
    │   ├── heroes/
    │   ├── enemies/
    │   ├── items/
    │   ├── effects/
    │   └── backgrounds/
    └── sounds/            # Efeitos sonoros (futuro)
```

## 🚀 Como Usar

1. Abra `index.html` no navegador
2. Selecione seu herói
3. Combata inimigos e ganhe ouro
4. Use o ouro para comprar upgrades
5. Seu progresso é salvo automaticamente

## 🎨 Assets

Os sprites estão em `assets/sprites/`. Para adicionar novos:

1. Coloque a imagem PNG na pasta correta
2. Atualize `config.js` com a referência
3. Estilo será aplicado automaticamente

## 💾 Salvamento

O jogo salva automaticamente no `localStorage` a cada segundo. Não é necessário fazer nada manualmente.

## 🛠️ Desenvolvimento

Para modificar:

- **Game Logic**: Edite `js/game.js`
- **Interface**: Edite `js/ui.js`
- **Dados**: Edite `js/config.js`
- **Estilos**: Edite `css/style.css`

## 📝 License

MIT - Sinta-se livre para usar e modificar!
