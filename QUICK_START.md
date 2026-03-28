# ⚡ Quick Start - Crear Tu Primer Juego JRPG

## 1. Copiar la Plantilla (2 minutos)

```bash
cp -r games/game.template games/mi-juego
```

## 2. Cambia el Juego Activo (30 segundos)

Edita `src/main.js` y cambia:

```javascript
// Línea: const gameLoader = initializeGameLoader('ff7');
// A:
const gameLoader = initializeGameLoader('mi-juego');
```

## 3. Personaliza el Juego (5 minutos)

### A. Edita `games/mi-juego/config.js`:

```javascript
export const gameConfig = {
  id: 'mi-juego',
  name: '🎮 Mi Increíble Juego',           // ← CAMBIAR
  ui: {
    primaryColor: '#FF0000',                 // ← CAMBIAR
    secondaryColor: '#00FF00'                // ← CAMBIAR
  },
  combat: {
    maxAllies: 3,
    maxEnemies: 3
  }
};
```

### B. Edita `games/mi-juego/data/heroes.json`:

```json
[
  {
    "name": "Tu Héroe",                      // ← CAMBIAR
    "level": 1,
    "pg": 100,
    "pgMax": 100,
    "pm": 50,
    "pmMax": 50,
    "type": "warrior",
    "damage": 1,
    "fileName": "hero-1",                    // ← Importante
    "actions": [...]
  }
]
```

### C. Edita `games/mi-juego/data/enemies.json`:

```json
[
  {
    "name": "Tu Enemigo",                    // ← CAMBIAR
    "level": 1,
    "pg": 50,
    "pgMax": 50,
    "type": "enemy",
    "enemyImage": "goblin.gif",              // ← Importante
    "actions": [...]
  }
]
```

### D. Edita idiomas:

**`games/mi-juego/language/en.json`:**
```json
{
  "game_title": "Mi Juego Epic", 
  "attack": "Attack",
  ...
}
```

**`games/mi-juego/language/es.json`:**
```json
{
  "game_title": "Mi Juego Épico",
  "attack": "Ataque",
  ...
}
```

## 4. Agrega Assets (10 minutos)

Crea la carpeta: `public/games/mi-juego/assets/`

Estructura:
```
public/games/mi-juego/assets/
├── sprites/
│   ├── heroes/
│   │   ├── hero-1-top.png
│   │   ├── hero-1-middle.png
│   │   └── hero-1-bottom.png
│   └── enemies/
│       └── goblin.gif
├── music/
│   └── battle.mp3
└── effects/
    └── attack.mp3
```

⚠️ **Los nombres de archivos DEBEN coincider con los `fileName` en los JSONs**

## 5. ¡Listo! Ejecuta el Juego

```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173)

---

## 🎮 Ejemplo Mínimo (Sin cambios)

Si quieres **solo probar sin crear assets**:

1. `cp -r games/game.template games/test`
2. `src/main.js` → cambiar a `'test'`
3. `npm run dev`

El juego funcionará con datos de ejemplo (sin imágenes).

---

## 📞 Solución de Problemas

### "No carga el juego"
```javascript
// En consola del navegador:
const gl = window.__gameLoader;
console.log(gl.getConfig()); // Debe mostrar tu config
```

### "No encuentra imágenes"
Verifica que existan en:
- `public/games/[game-id]/assets/sprites/heroes/[fileName].png`
- `public/games/[game-id]/assets/sprites/enemies/[enemyImage]`

### "El idioma no se actualiza"
Asegúrate:
- Todos los JSONs de idioma existan en `language/`
- Los nombres estén en `language/index.js`
- Las claves sean idénticas en todos los idiomas

---

## 🚀 Crear Segundo Juego

```bash
cp -r games/mi-juego games/otro-juego
# Editar games/otro-juego/config.js, data/*, language/*
# Agregar assets a public/games/otro-juego/
# Cambiar src/main.js a 'otro-juego'
# npm run dev
```

---

## 💡 Tips

- Usa `level` para calcular daño automáticamente
- `fileName` en héroes y `enemyImage` en enemigos son obligatorios
- Los `type` disponibles: warrior, magician, god (héroes), enemy (enemigos)
- Las acciones se crean automáticamente si los datos JSON son correctos
- Puedes tener 3-5 idiomas sin problema

---

## 📖 Documentación Completa

Cuando necesites más detalles:
- `RESUMEN_CAMBIOS.md` - Cambios técnicos realizados
- `JRPG_ENGINE_GUIDE.md` - Guía detallada completa
- `MOTOR_JRPG_ARQUITECTURA.md` - Arquitectura técnica
- `games/README.md` - Estructura de directorios

---

**¿Listo? ¡Crea tu primer juego en 20 minutos!** 🎮✨
