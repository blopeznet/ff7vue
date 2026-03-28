/**
 * Game Template Configuration
 * 
 * INSTRUCCIONES:
 * 1. Copia esta carpeta y renómbrala con tu nombre de juego
 * 2. Actualiza los valores según tu juego
 * 3. Asegúrate de que los assets existan en public/games/[gameId]/assets/
 */

export const gameConfig = {
  // Identificador único del juego (usar en GameLoader)
  id: 'game-template',
  
  // Información del juego
  name: 'Template Game',
  version: '1.0.0',
  description: 'A template JRPG game',
  
  // Configuración UI
  ui: {
    primaryColor: '#0099FF',      // Color principal de la UI
    secondaryColor: '#FF0099',    // Color secundario
    theme: 'dark'                 // 'dark' o 'light'
  },
  
  // Configuración de combate
  combat: {
    maxAllies: 3,                 // Máximo de aliados en combate
    maxEnemies: 3,                // Máximo de enemigos en combate
    turnBased: true,              // Sistema de turnos
    allowFlee: true               // Permitir huir del combate
  },
  
  // Configuración del equipo inicial
  party: {
    startLevel: 1,                // Nivel inicial
    startGil: 1000,               // Moneda inicial
    startHitPoints: 100           // HP inicial (si aplica)
  },
  
  // Configuración de audio
  audio: {
    defaultVolume: 1.0,           // Volumen por defecto (0.0 - 1.0)
    enableSFX: true,              // Habilitar efectos de sonido
    enableMusic: true             // Habilitar música
  },
  
  // Configuración de dificultad (opcional)
  difficulty: {
    enemyDamageMultiplier: 1.0,   // Multiplicador de daño enemigo
    playerDamageMultiplier: 1.0   // Multiplicador de daño jugador
  }
};

export default gameConfig;
