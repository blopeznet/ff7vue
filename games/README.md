# Games Directory Structure

Este directorio contiene la configuración, datos e idiomas de cada juego reutilizable que puede ejecutar el motor JRPG.

## Estructura General

```
games/
├── ff7/              # Juego Final Fantasy VII (incluido)
├── game.template/    # Plantilla para crear nuevos juegos
└── [tu-juego]/       # Tu nuevo juego aquí
```

## Crear un Nuevo Juego

### Opción 1: Copiar la plantilla

```bash
cp -r games/game.template games/mi-nuevo-juego
```

### Opción 2: Crear estructura manual

Para cada juego necesitas:

```
games/[game-id]/
├── config.js              # Configuración del juego
├── data/
│   ├── heroes.json       # Personajes jugables
│   └── enemies.json      # Enemigos
└── language/
    ├── index.js          # Índice de idiomas
    ├── en.json           # Idioma inglés
    └── es.json           # Idioma español
```

## Archivos Requeridos

### `config.js`
Define la configuración del juego:
- ID único
- Nombre y versión
- Colores de UI
- Parámetros de combate
- Configuración de audio

### `data/heroes.json`
Array de personajes jugables con:
- Estadísticas (nivel, HP, MP, etc.)
- Tipos de personaje (warrior, magician, god)
- Acciones disponibles en combate
- Magias y habilidades

### `data/enemies.json`
Array de enemigos con:
- Estadísticas
- Tipo siempre "enemy"
- Imagen del enemigo (GIF)
- Acciones en combate

### `language/index.js`
Importa todos los idiomas disponibles:
```javascript
import en from './en.json';
import es from './es.json';

export const languages = { en, es };
```

### `language/*.json`
Archivos de traducción con claves de strings del juego.

## Assets Esperados

Los assets deben estar en `public/games/[game-id]/assets/`:

```
public/games/[game-id]/assets/
├── sprites/
│   ├── heroes/          # PNG de personajes
│   │   ├── hero-1-top.png
│   │   ├── hero-1-middle.png
│   │   └── hero-1-bottom.png
│   └── enemies/         # GIF de enemigos
│       ├── goblin.gif
│       ├── orc.gif
│       └── dragon.gif
├── music/               # MP3 de música de fondo
│   ├── battle.mp3
│   └── victory.mp3
├── effects/             # MP3 de efectos de sonido
│   ├── attack.mp3
│   ├── magic.mp3
│   └── heal.mp3
└── images/              # PNG/JPG de UI
    ├── background.jpg
    └── logo.png
```

## Cambiar Juego Activo

Edita `src/main.js`:

```javascript
import { initializeGameLoader } from './utils/gameLoader';

// Cambiar 'ff7' por tu juego
const gameLoader = initializeGameLoader('mi-nuevo-juego');
```

## Convenciones

- **gameId**: Usa kebab-case (mi-nuevo-juego)
- **fileName**: Identificador único para sprites (hero-1, enemy-goblin)
- **Claves de idioma**: Usa snake_case (game_title, menu_options)
- **Niveles**: Empezar en 1 o configurar según necesidad
- **Tipos**: warrior, magician, god (héroes), enemy (enemigos)

## Ejemplo Mínimo

Para crear un juego funcional necesitas:

1. `config.js` - Mínimamente con id y name
2. `data/heroes.json` - Al menos 1 héroe
3. `data/enemies.json` - Al menos 1 enemigo
4. `language/index.js` - Con importes de idiomas
5. `language/en.json` - Con valores en inglés
6. Assets en `public/games/[game-id]/assets/sprites/`

## Validación

Ejecuta en consola para verificar que el juego se cargó:

```javascript
const gameLoader = window.__gameLoader; // Inyectado en App.vue
console.log(gameLoader.getConfig());
console.log(gameLoader.getHeroes());
console.log(gameLoader.getEnemies());
```

## Documentación Completa

Ver `JRPG_ENGINE_GUIDE.md` para documentación detallada de:
- Estructura de datos
- Cálculo de daño
- Sistema de acciones
- Cómo agregar nuevos tipos de datos

---

**¡Listo para crear tu propio JRPG!** 🎮
