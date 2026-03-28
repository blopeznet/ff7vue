# 🎮 Motor JRPG Genérico - Generador de Aventuras JRPG

Un motor JRPG modular y reutilizable construido con **Vue 3 + Pinia + Vite** que permite crear múltiples juegos diferentes sin modificar el código fuente del motor.

![JRPG Engine](https://img.shields.io/badge/JRPG-Engine-blue)
![Vue 3](https://img.shields.io/badge/Vue-3-green)
![Pinia](https://img.shields.io/badge/Pinia-State_Management-orange)
![Vite](https://img.shields.io/badge/Vite-Build_Tool-purple)

---

## ✨ Características

- 🎮 **Motor de combate genérico** - Lógica de turnos compartida
- 📦 **Multijuego** - Crea diferentes juegos en la misma instalación
- 🌍 **Multiidioma** - Sistema i18n integrado y dinámico
- ⚙️ **Configuración flexible** - JSON para héroes, enemigos, idiomas
- 🎨 **Assets modulares** - Sprites, música y efectos separados por juego
- 📱 **PWA Ready** - Funciona offline y se instala en dispositivos
- 🚀 **Carga dinámica** - Cambia juegos sin recompilar

---

## 📁 Estructura del Proyecto

```
📂 ff7vue/
├── 📂 games/                          # Juegos
│   ├── 📂 ff7/                        # Final Fantasy VII
│   │   ├── config.js                  # Configuración
│   │   ├── 📂 data/
│   │   │   ├── heroes.json            # Personajes
│   │   │   └── enemies.json           # Enemigos
│   │   └── 📂 language/
│   │       ├── en.json
│   │       └── es.json
│   └── 📂 game.template/              # Plantilla para nuevos juegos
│
├── 📂 src/
│   ├── 📂 stores/                     # Estado (Pinia)
│   │   ├── fight.js                   # Lógica de combate
│   │   ├── map.js
│   │   └── app.js
│   ├── 📂 composables/
│   │   ├── useGameAssets.js           # ← NUEVO: Acceso a assets
│   │   └── localization.js
│   ├── 📂 utils/
│   │   └── gameLoader.js              # ← NUEVO: Cargador dinámico
│   ├── App.vue                        # ACTUALIZADO
│   ├── main.js                        # ACTUALIZADO
│   └── ...
│
├── 📂 public/games/                   # Assets por juego
│   └── ff7/assets/
│       ├── sprites/
│       ├── music/
│       ├── effects/
│       └── images/
│
├── 📄 QUICK_START.md                  # Inicio rápido
├── 📄 RESUMEN_CAMBIOS.md              # Cambios principales
├── 📄 JRPG_ENGINE_GUIDE.md            # Guía completa
└── 📄 MOTOR_JRPG_ARQUITECTURA.md      # Documentación técnica
```

---

## 🚀 Inicio Rápido

### 1. Instalar (si es nuevo proyecto)

```bash
npm install
npm run dev
```

### 2. Crear tu primer juego (5 minutos)

```bash
# Copiar plantilla
cp -r games/game.template games/mi-juego

# Cambiar en src/main.js:
# const gameLoader = initializeGameLoader('mi-juego');

# Personalizar:
# - games/mi-juego/config.js
# - games/mi-juego/data/heroes.json
# - games/mi-juego/data/enemies.json

# ¡Listo!
npm run dev
```

▶️ **Ver [QUICK_START.md](QUICK_START.md) para más detalles**

---

## 🎯 Conceptos Clave

### GameLoader - Cargador Dinámico

```javascript
import { getGameLoader, initializeGameLoader } from '@/utils/gameLoader';

// Inicializar
const gameLoader = initializeGameLoader('ff7');
await gameLoader.loadAll();

// Acceder a datos
const heroes = gameLoader.getHeroes();
const enemies = gameLoader.getEnemies();
const config = gameLoader.getConfig();
```

### useGameAssets - Composable para Assets

```javascript
import { useGameAssets } from '@/composables/useGameAssets';

export default {
  setup() {
    const { getHeroSprite, getMusic, getGameConfig } = useGameAssets();
    
    // Usar en componentes
    const sprite = getHeroSprite('cloud', 'top');
    const bgm = getMusic('battle');
  }
}
```

### Estructura de Datos

```json
// games/mi-juego/data/heroes.json
{
  "name": "Cloud",
  "level": 50,
  "pg": 500,              // Vida
  "pm": 100,              // Magia
  "type": "warrior",      // warrior, magician, god
  "fileName": "cloud",    // ID único
  "actions": [...]        // Acciones disponibles
}
```

---

## 📚 Documentación

| Documento | Propósito |
|-----------|-----------|
| [QUICK_START.md](QUICK_START.md) | Crear primer juego en 20 minutos |
| [RESUMEN_CAMBIOS.md](RESUMEN_CAMBIOS.md) | Cambios arquitectónicos realizados |
| [JRPG_ENGINE_GUIDE.md](JRPG_ENGINE_GUIDE.md) | Guía completa para crear juegos |
| [MOTOR_JRPG_ARQUITECTURA.md](MOTOR_JRPG_ARQUITECTURA.md) | Arquitectura técnica detallada |
| [games/README.md](games/README.md) | Estructura de directorios |

---

## 💻 Stack Tecnológico

```json
{
  "framework": "Vue 3",
  "stateManagement": "Pinia",
  "routing": "Vue Router",
  "i18n": "Vue i18n",
  "buildTool": "Vite",
  "pwa": "vite-plugin-pwa"
}
```

---

## 🎮 Crear Múltiples Juegos

### Opción 1: Tiempo de Compilación

Cambia `src/main.js`:
```javascript
const gameLoader = initializeGameLoader('otro-juego');
```

### Opción 2: Tiempo de Ejecución

```javascript
const gameLoader = getGameLoader();
gameLoader.switchGame('otro-juego');
await gameLoader.loadAll();
location.reload();
```

---

## 🛠️ Desarrollar

```bash
# Instalar dependencias
npm install

# Desarrollo con hot reload
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

---

## 📋 Requisitos de Assets

Cada juego necesita assets en `public/games/[game-id]/assets/`:

```
sprites/
├── heroes/
│   ├── hero-1-top.png
│   ├── hero-1-middle.png
│   └── hero-1-bottom.png
└── enemies/
    ├── goblin.gif
    └── orc.gif

music/
├── battle.mp3
└── victory.mp3

effects/
├── attack.mp3
└── magic.mp3
```

⚠️ **Los nombres deben coincidir con `fileName` en JSON**

---

## 🔄 Flujo de Inicialización

```
1. main.js carga GameLoader
   ↓
2. GameLoader inyectable en componentes
   ↓
3. App.vue monta y llama gameLoader.loadAll()
   ↓
4. Se cargan config, datos e idiomas
   ↓
5. updateI18nMessages() actualiza traducciones
   ↓
6. Stores listos con datos dinámicos
   ↓
7. Juego funcional
```

---

## 💡 Casos de Uso

- ✅ Crear múltiples JRPG con el mismo motor
- ✅ JRPG maker genérico
- ✅ Motor educativo para enseñar Vue
- ✅ Prototipado rápido de juegos
- ✅ Juegos con contenido dinámico (DLC)
- ✅ Adaptabilidad a nuevos idiomas

---

## 🚀 Mejoras Futuras

- [ ] Editor visual de datos
- [ ] Sistema de items y equipamiento
- [ ] Sistema de misiones
- [ ] Guardar en cloud
- [ ] Multijugador
- [ ] Sistema de logros
- [ ] Seleccionador de juegos en UI
- [ ] Importar datos desde CSV/Excel

---

## 📝 Ejemplos

### Crear Héroe

```javascript
// games/mi-juego/data/heroes.json
{
  "name": "Legolas",
  "level": 30,
  "pg": 300,
  "pgMax": 300,
  "pm": 60,
  "pmMax": 60,
  "type": "warrior",
  "damage": 2,
  "fileName": "legolas",
  "actions": [...]
}
```

### Crear Enemigo

```javascript
// games/mi-juego/data/enemies.json
{
  "name": "Troll",
  "level": 25,
  "pg": 200,
  "pgMax": 200,
  "type": "enemy",
  "damage": 3,
  "enemyImage": "troll.gif",
  "actions": [{"name": "attack", ...}]
}
```

### Usar en Componente

```vue
<script setup>
import { useGameAssets } from '@/composables/useGameAssets';

const { getHeroSprite, getGameConfig } = useGameAssets();
const config = getGameConfig();
const heroImage = getHeroSprite('legolas', 'top');
</script>

<template>
  <div :style="{ color: config.ui.primaryColor }">
    <img :src="heroImage" alt="Hero">
  </div>
</template>
```

---

## 🎓 Aprender Más

### Documentación Oficial

- [Vue 3 Docs](https://vuejs.org)
- [Pinia Docs](https://pinia.vuejs.org)
- [Vite Docs](https://vitejs.dev)
- [Vue i18n Docs](https://vue-i18n.intlify.dev)

### En este Proyecto

1. Comienza con [QUICK_START.md](QUICK_START.md)
2. Lee [JRPG_ENGINE_GUIDE.md](JRPG_ENGINE_GUIDE.md) para detalles
3. Explora [games/game.template/](games/game.template/) para ejemplos
4. Revisa [src/utils/gameLoader.js](src/utils/gameLoader.js) para entender el sistema

---

## 📞 Solución de Problemas

### Q: "El juego no carga"
**A:** Verifica que `gameLoader.loadAll()` se ejecutó:
```javascript
console.log(gameLoader.getConfig());
```

### Q: "Los sprites no aparecen"
**A:** Asegúrate que los archivos existan en:
```
public/games/[game-id]/assets/sprites/heroes/[fileName].png
public/games/[game-id]/assets/sprites/enemies/[enemyImage]
```

### Q: "El idioma no se actualiza"
**A:** Verifica que todos los archivos JSON existan en `language/` y estén en `index.js`

---

## 📄 Licencia

Este motor JRPG está disponible para uso personal y educativo.

---

## ✨ Créditos

Creado como engine genérico JRPG para permitir la creación de múltiples juegos sin duplicar código.

---

## 🎮 ¿Listo para Jugar?

```bash
npm run dev
# Abre http://localhost:5173
```

**¡A crear tu primer JRPG!** 🚀

---

**Última actualización: Marzo 2026**
