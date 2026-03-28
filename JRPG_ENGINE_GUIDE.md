# JRPG Engine - Guía de Crear Nuevos Juegos

Este motor JRPG genérico permite crear múltiples juegos intercambiando datos, assets e idiomas sin necesidad de modificar el código fuente.

## Estructura de un Juego

Cada juego debe estar en su propia carpeta bajo `/games/`:

```
games/
├── ff7/                    # Juego Final Fantasy VII
│   ├── config.js          # Configuración del juego
│   ├── data/
│   │   ├── heroes.json    # Personajes jugables
│   │   └── enemies.json   # Enemigos
│   └── language/
│       ├── index.js       # Índice de idiomas
│       ├── en.json        # Idioma inglés
│       └── es.json        # Idioma español
│
├── my-game/               # Tu nuevo juego
│   └── ... (misma estructura)
│
└── game.template/         # Plantilla para nuevos juegos
    └── ... (estructura de ejemplo)
```

## Crear un Nuevo Juego

### 1. Crear la carpeta del juego

```bash
cp -r games/game.template games/mi-juego
```

### 2. Configurar config.js

Edita `games/mi-juego/config.js`:

```javascript
export const gameConfig = {
  id: 'mi-juego',
  name: 'Mi Increíble Juego JRPG',
  version: '1.0.0',
  
  ui: {
    primaryColor: '#FF5500',
    secondaryColor: '#00FFAA',
    theme: 'dark'
  },
  
  combat: {
    maxAllies: 4,
    maxEnemies: 5,
    turnBased: true
  }
};
```

### 3. Definir Héroes (heroes.json)

```json
[
  {
    "name": "Héroe1",
    "level": 50,
    "pg": 500,
    "pgMax": 500,
    "pm": 100,
    "pmMax": 100,
    "type": "warrior",
    "damage": 2,
    "isAvailable": true,
    "isDead": false,
    "isEnemy": false,
    "hasAttacked": false,
    "fileName": "hero-1",
    "actions": [
      {
        "name": "attack",
        "enabled": true,
        "pmPrice": 0,
        "fileName": "attack"
      },
      {
        "name": "magic",
        "enabled": true,
        "pmPrice": 0,
        "fileName": "magic",
        "magics": [
          {
            "name": "fuego",
            "enabled": true,
            "fileName": "fire"
          }
        ]
      }
    ]
  }
]
```

### 4. Definir Enemigos (enemies.json)

```json
[
  {
    "name": "Goblin",
    "level": 10,
    "pg": 100,
    "pgMax": 100,
    "pm": 20,
    "pmMax": 20,
    "type": "enemy",
    "damage": 1,
    "isAvailable": false,
    "isDead": false,
    "isEnemy": true,
    "hasAttacked": false,
    "enemyImage": "goblin.gif",
    "actions": [
      {
        "name": "attack",
        "enabled": true,
        "pmPrice": 0,
        "fileName": "attack"
      }
    ]
  }
]
```

### 5. Definir Idiomas

**games/mi-juego/language/index.js:**

```javascript
import en from './en.json';
import es from './es.json';

export const languages = { en, es };
export default languages;
```

**games/mi-juego/language/en.json:**

```json
{
  "game_title": "My Awesome Game",
  "attack": "Attack",
  "magic": "Magic",
  "win_fight": "You won the battle!",
  ...
}
```

### 6. Cambiar el Juego en Tiempo de Ejecución

En `src/main.js`, cambia el juego activo:

```javascript
import { initializeGameLoader } from './utils/gameLoader';

// Cambiar 'ff7' por 'mi-juego'
const gameLoader = initializeGameLoader('mi-juego');
```

## Estructura de Datos Detallada

### Character (Héroe o Enemigo)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | string | Nombre del personaje |
| level | number | Nivel actual |
| pg | number | Puntos de vida actuales |
| pgMax | number | Máximo de puntos de vida |
| pm | number | Puntos de magia actuales |
| pmMax | number | Máximo de puntos de magia |
| type | string | Tipo: 'warrior', 'magician', 'god', 'enemy' |
| damage | number | Daño base |
| isAvailable | boolean | Disponible al inicio |
| isDead | boolean | Si está muerto |
| isEnemy | boolean | Si es enemigo |
| hasAttacked | boolean | Si ya atacó este turno |
| fileName | string | Identificador para sprites/posición |
| actions | array | Array de acciones disponibles |

### Action

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | string | Nombre de la acción |
| enabled | boolean | Habilitada |
| pmPrice | number | Costo en PM |
| fileName | string | Identificador |
| magics | array | (Solo magia) Array de magias |

### Magic

| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | string | Nombre de la magia |
| enabled | boolean | Habilitada |
| fileName | string | Identificador |

## Usar GameLoader en Componentes

```javascript
import { useGameAssets } from '@/composables/useGameAssets';

export default {
  setup() {
    const { getHeroSprite, getMusic, getGameConfig } = useGameAssets();
    
    const config = getGameConfig();
    const heroImage = getHeroSprite('cloud', 'top');
    const bgm = getMusic('battle');
    
    return { config, heroImage, bgm };
  }
};
```

## Cambiar Juego Dinámicamente

```javascript
import { getGameLoader } from '@/utils/gameLoader';

async function switchGame(gameId) {
  const gameLoader = getGameLoader();
  gameLoader.switchGame(gameId);
  await gameLoader.loadAll();
  // Recargar la aplicación o actualizar stores
}
```

## Assets Esperados

Crea la carpeta `public/games/mi-juego/assets/` con:

```
public/games/mi-juego/assets/
├── sprites/
│   ├── heroes/ (PNG de héroes)
│   └── enemies/ (GIF de enemigos)
├── music/ (MP3 de música)
├── effects/ (MP3 de efectos de sonido)
└── images/ (PNG/JPG de imágenes UI)
```

## Notas Importantes

- Los datos JSON deben tener la estructura exacta especificada
- Los `fileName` deben corresponder con los archivos de sprites
- Los idiomas deben tener las mismas claves para mantener consistencia
- El `gameId` debe ser único para cada juego
- Los cambios en `config.js` afectan el comportamiento del motor

¡Ahora puedes crear tu propio JRPG! 🎮
