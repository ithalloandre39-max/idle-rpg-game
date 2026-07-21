# Assets do Jogo

Pasta para organizar todos os recursos visuais do jogo.

## Estrutura

```
assets/
├── sprites/
│   ├── heroes/          # Sprites dos heróis
│   ├── enemies/         # Sprites dos inimigos
│   ├── items/           # Sprites de itens
│   ├── effects/         # Sprites de efeitos
│   └── backgrounds/     # Fundos/cenários
└── sounds/              # Sons e música (futuro)
```

## Como Adicionar Sprites

1. Coloque o arquivo PNG na pasta apropriada
2. Atualize `js/config.js` com a referência
3. Atualize `css/sprites.css` com o estilo

## Formato Recomendado

- **Tamanho**: 128x128px ou 256x256px
- **Formato**: PNG com transparência
- **Naming**: `heroi-nome.png`, `inimigo-nome.png`
