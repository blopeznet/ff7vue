# Motor JRPG Genérico - Arquitectura

## Descripción General

Este es un motor JRPG (Japanese Role-Playing Game) reutilizable construido con **Vue 3 + Pinia + Vite**. Diseñado para permitir crear múltiples juegos sin modificar la lógica central del motor.

## Características Principales

✅ **Motor de combate genérico** - Lógica de turnos independiente del juego
✅ **Sistema de configuración dinámico** - Cargar datos de juegos en tiempo de ejecución
✅ **Multijuego** - Soporta múltiples juegos en la misma instalación
✅ **Multiidioma** - Sistema i18n integrado y dinámico
✅ **Assets modulares** - Imágenes, música y efectos separados por juego
✅ **PWA Compatible** - Funciona offline y se puede instalar

## Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    App.vue                           │
│  (Inicializa GameLoader y carga datos del juego)    │
└────────────────────┬────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
        ▼                         ▼
  GameLoader              Stores (Pinia)
  (Servicios)             ├── app.js
  ├── loadAll()           ├── fight.js
  ├── loadConfig()        └── map.js
  ├── loadHeroes()        
  ├── loadEnemies()   
  └── loadLanguages()
        │
        ├─► games/ff7/config.js ─────► Configuración
        ├─► games/ff7/data/*.json ───► Datos de juego
        └─► games/ff7/language/*.json ► Idiomas
```

## Componentes Clave

### 1. **GameLoader** (`src/utils/gameLoader.js`)

Servicio singleton que gestiona la carga dinámica de datos:

```javascript
const gameLoader = initializeGameLoader('ff7');
await gameLoader.loadAll();

// Acceso a datos
const heroes = gameLoader.getHeroes();
const enemies = gameLoader.getEnemies();
const config = gameLoader.getConfig();
```

### 2. **Composable useGameAssets** (`src/composables/useGameAssets.js`)

Proporciona acceso a assets y configuración en componentes:

```javascript
const { getHeroSprite, getMusic, getGameConfig } = useGameAssets();
```

### 3. **Stores Dinámicos** (`src/stores/`)

- `fight.js` - Lógica de combate (carga datos dinámicamente)
- `map.js` - Sistemas de mapa
- `app.js` - Estado global de la aplicación

### 4. **Estructura de Juegos** (`games/`)

Cada juego en su propia carpeta con estructura estandarizada:

```
games/ff7/
├── config.js           # Configuración específica
├── data/
│   ├── heroes.json
│   └── enemies.json
└── language/
    ├── en.json
    └── es.json
```

## Flujo de Inicialización

1. **`main.js`** - Carga Vue, Pinia, i18n
2. **Inyecta GameLoader** - Disponible en todos los componentes
3. **`App.vue`** - LLama a `gameLoader.loadAll()`
4. **Datos cargados** - Stores pueden acceder a los datos
5. **i18n actualizado** - Mensajes del juego cargados

## Ventajas de esta Arquitectura

| Aspecto | Ventaja |
|--------|---------|
| **Mantenibilidad** | Código compartido, datos separados |
| **Escalabilidad** | Fácil agregar nuevos juegos |
| **Flexibilidad** | Cambiar juego sin recompilar |
| **Reutilización** | Lógica de combate compartida |
| **Modularidad** | Cada juego es independiente |

## Cambiar Entre Juegos

### Opción 1: En tiempo de compilación
Edita `src/main.js`:
```javascript
const gameLoader = initializeGameLoader('mi-juego');
```

### Opción 2: En tiempo de ejecución
```javascript
const gameLoader = getGameLoader();
gameLoader.switchGame('otro-juego');
await gameLoader.loadAll();
```

## Extensibilidad

### Agregar Nuevos Datos
1. Crear archivo JSON en `games/[gameId]/data/nuevo.json`
2. Agregar método a GameLoader si es necesario
3. Acceder desde stores o composables

### Agregar Nuevas Acciones
1. Extender JSON de héroe/enemigo con nueva acción
2. Actualizar lógica en `fight.js`
3. Crear componentes UI para nuevo tipo de acción

### Agregar Nuevos Idiomas
1. Crear archivo `games/[gameId]/language/[locale].json`
2. Agregar al índice `language/index.js`
3. Automáticamente disponible en i18n

## Mejoras Futuras

- [ ] Editor visual de datos de juego
- [ ] Sistema de items y equipamiento
- [ ] Sistema de misiones/quests
- [ ] Árboles de habilidades
- [ ] Editor de diálogos
- [ ] Sistema de guardado en cloud
- [ ] Modo multijugador
- [ ] Sistema de premios y logros

## Estructura Esperada de Datos

Ver `JRPG_ENGINE_GUIDE.md` para documentación completa de esquemas JSON.

## Stack Tecnológico

- **Vue 3** - Framework UI reactivo
- **Pinia** - State management
- **Vue Router** - Routing
- **Vue i18n** - Internacionalización
- **Vite** - Build tool rápido
- **PWA Plugin** - Capacidades offline

## Desarrollo

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build
npm run build

# Preview
npm run preview
```

---

**Creado con ♥ como motor JRPG genérico y reutilizable**
