# Refactorización a Motor JRPG Genérico - Resumen de Cambios

## 📋 Descripción General

Tu proyecto ha sido transformado de un juego específico de FF7 a un **motor JRPG genérico reutilizable** que permite crear múltiples juegos sin modificar la lógica central.

---

## 🎯 Cambios Principales

### 1. **estructura de Directorios**

Se creó una nueva estructura para alojar múltiples juegos:

```
games/
├── ff7/                  # Tu juego FF7 (datos migrados)
│   ├── config.js
│   ├── data/
│   │   ├── heroes.json
│   │   └── enemies.json
│   └── language/
│       ├── en.json
│       └── es.json
├── game.template/        # Plantilla ANOTADA para nuevos juegos
│   └── (misma estructura con ejemplos)
└── README.md            # Documentación de la carpeta games
```

**Ventaja**: Cada juego es independiente. Puedes tener `games/zelda-like/`, `games/dragon-quest/`, etc., todos con la misma lógica.

### 2. **GameLoader.js** (`src/utils/gameLoader.js`)

Nuevo servicio singleton que:
- Carga dinámicamente la configuración de un juego
- Importa héroes, enemigos e idiomas en tiempo de ejecución
- Proporciona métodos para acceder a assets (`getAssetPath()`)
- Permite cambiar de juego sin recompilar

```javascript
// Uso:
const gameLoader = getGameLoader();
await gameLoader.loadAll();
const heroes = gameLoader.getHeroes();
const config = gameLoader.getConfig();
```

### 3. **useGameAssets Composable** (`src/composables/useGameAssets.js`)

Nuevo composable que:
- Proporciona acceso a sprites, música y efectos
- Inyectable en cualquier componente Vue
- Devuelve rutas correctas según el juego actual

```javascript
const { getHeroSprite, getMusic, getGameConfig } = useGameAssets();
```

### 4. **Stores Refactorizados** 

#### `src/stores/fight.js`
- ❌ Removido: `import heroesData from "../data/heroes.json"`
- ❌ Removido: `import enemiesData from "../data/enemies.json"`
- ✅ Agregado: Carga dinámica desde GameLoader

```javascript
async initCharacters() {
  const gameLoader = getGameLoader();
  const heroesData = gameLoader.getHeroes();
  const enemiesData = gameLoader.getEnemies();
  // ... resto de la lógica
}
```

### 5. **i18n Dinámico** (`src/i18n/index.js`)

Nueva función `updateI18nMessages()` que:
- Carga idiomas del juego actual
- Actualiza mensajes en tiempo de ejecución
- Mantiene fallback a idiomas por defecto

### 6. **App.vue Mejorado**

Ahora:
- Inyecta GameLoader globalmente
- Carga datos del juego en `onMounted()`
- Actualiza i18n automáticamente
- Maneja errores de carga

### 7. **main.js Mejorado**

```javascript
const gameLoader = initializeGameLoader('ff7');
app.provide('gameLoader', gameLoader);
```

GameLoader ahora es inyectable en todos los componentes.

---

## 📦 Archivos Creados

| Archivo | Descripción |
|---------|------------|
| `src/utils/gameLoader.js` | Servicio de carga dinámico |
| `src/composables/useGameAssets.js` | Composable para assets |
| `games/ff7/config.js` | Config de FF7 |
| `games/ff7/data/*.json` | Datos de FF7 migrados |
| `games/ff7/language/*.json` | Idiomas de FF7 migrados |
| `games/game.template/` | Plantilla completa para nuevos juegos |
| `JRPG_ENGINE_GUIDE.md` | Guía completa para crear juegos |
| `MOTOR_JRPG_ARQUITECTURA.md` | Documentación de arquitectura |
| `games/README.md` | Documentación de la carpeta games |

---

## ✅ Archivos Modificados

| Archivo | Cambios |
|---------|---------|
| `src/main.js` | Inyectar GameLoader |
| `src/App.vue` | Cargar datos del juego |
| `src/i18n/index.js` | Agregar updateI18nMessages() |
| `src/stores/fight.js` | Carga dinámica de héroes/enemigos |

---

## 🚀 Cómo Usar

### Opción 1: Continuar con FF7 (Sin cambios en funcionamiento)

El juego sigue funcionando igual. Los datos se cargan dinámicamente pero del mismo juego FF7.

### Opción 2: Crear un Nuevo Juego

```bash
# 1. Copiar plantilla
cp -r games/game.template games/mi-juego

# 2. Editar src/main.js
const gameLoader = initializeGameLoader('mi-juego');  // Cambiar 'ff7' → 'mi-juego'

# 3. Completar datos
# - Actualizar games/mi-juego/config.js
# - Crear heroes en games/mi-juego/data/heroes.json
# - Crear enemigos en games/mi-juego/data/enemies.json
# - Traducir en games/mi-juego/language/en.json y es.json

# 4. Agregar assets
# public/games/mi-juego/assets/sprites/heroes/
# public/games/mi-juego/assets/sprites/enemies/
# public/games/mi-juego/assets/music/
# public/games/mi-juego/assets/effects/

# 5. ¡Listo! npm run dev
```

### Opción 3: Cambiar Juego en Tiempo de Ejecución

```javascript
import { getGameLoader } from '@/utils/gameLoader';

async function switchGame(gameId) {
  const gameLoader = getGameLoader();
  gameLoader.switchGame(gameId);
  await gameLoader.loadAll();
  location.reload(); // O actualizar stores
}
```

---

## 🎮 Estructura de Datos (Ejemplo)

### `games/mi-juego/config.js`
```javascript
export const gameConfig = {
  id: 'mi-juego',
  name: 'Mi Juego',
  ui: { primaryColor: '#FF0000', ... },
  combat: { maxAllies: 3, maxEnemies: 3 }
};
```

### `games/mi-juego/data/heroes.json`
```json
[
  {
    "name": "Héroe1",
    "level": 50,
    "pg": 500,
    "pgMax": 500,
    "type": "warrior",
    "fileName": "hero-1",
    "actions": [...]
  }
]
```

Ver `JRPG_ENGINE_GUIDE.md` para documentación completa.

---

## 🔄 Flujo de Carga

```
1. main.js
   ↓
   Crea GameLoader inyectable
   ↓
2. App.vue (onMounted)
   ↓
   gameLoader.loadAll()
   ↓
3. GameLoader
   ├── Carga config.js
   ├── Carga heroes.json
   ├── Carga enemies.json
   └── Carga language/index.js
   ↓
4. updateI18nMessages()
   ↓
   i18n actualizado con idiomas del juego
   ↓
5. Stores listos para usar datos dinámicos
```

---

## 💡 Beneficios

| Beneficio | Explicación |
|-----------|------------|
| **Reutilización** | La lógica de combate es compartida entre juegos |
| **Escalabilidad** | Agregar nuevos juegos sin tocar código |
| **Mantenimiento** | Cada juego en su carpeta independiente |
| **Flexibilidad** | Cambiar juego sin recompilar |
| **Modularidad** | Assets e idiomas se cargan dinámicamente |
| **Documentación** | Plantillas y guías para nuevos desarrolladores |

---

## 📚 Documentación Disponible

1. **JRPG_ENGINE_GUIDE.md** - Guía paso a paso para crear juegos
2. **MOTOR_JRPG_ARQUITECTURA.md** - Documentación técnica de la arquitectura
3. **games/README.md** - Estructura y convenciones de directorios
4. **games/game.template/** - Plantilla anotada con ejemplos

---

## ⚠️ Cambios que Afectan el Código Existente

Si tienes componentes que importaban datos de `src/data/`, ahora deben usar:

```javascript
// Antes:
import heroes from '@/data/heroes.json';

// Ahora:
import { useGameAssets } from '@/composables/useGameAssets';
const { getHeroes } = useGameAssets();
const heroes = getHeroes();
```

---

## 🎯 Próximos Pasos Sugeridos

1. ✅ **Refactorización completada** - El motor está listo
2. 📂 **Crear un nuevo juego de ejemplo** - Prueba con `game.template`
3. 🎨 **Agregar assets para FF7** - Sprites, música, efectos
4. 🌍 **Agregar más idiomas** - Francés, alemán, etc.
5. 🎮 **Crear selector de juegos** - UI para cambiar entre juegos
6. 💾 **Sistema de guardado por juego** - Guarda separadas por gameId
7. 📦 **Publicar como librería** - Compartir el motor

---

## 🔗 Recursos

- **Vite**: https://vitejs.dev
- **Vue 3**: https://vuejs.org
- **Pinia**: https://pinia.vuejs.org
- **Vue i18n**: https://vue-i18n.intlify.dev/

---

**¡Tu proyecto ahora es un motor JRPG genérico totalmente funcional!** 🎉

Puedes crear tantos juegos como quieras solo replicando la estructura de `game.template` y cambiando datos, idiomas y assets.
