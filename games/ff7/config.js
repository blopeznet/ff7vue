/**
 * FF7 Game Configuration
 * Define todos los parámetros específicos del juego
 */
export const gameConfig = {
  id: 'ff7',
  name: 'Final Fantasy VII',
  version: '1.0.0',
  description: 'A classic JRPG adventure',
  
  // UI Configuration
  ui: {
    primaryColor: '#00a0e9',
    secondaryColor: '#ff00ff',
    theme: 'dark'
  },
  
  // Combat Configuration
  combat: {
    maxAllies: 3,
    maxEnemies: 3,
    turnBased: true,
    allowFlee: true
  },
  
  // Party Configuration
  party: {
    startLevel: 1,
    startGil: 1000,
    startHitPoints: 100
  },
  
  // Audio Configuration
  audio: {
    defaultVolume: 1.0,
    enableSFX: true,
    enableMusic: true
  }
};

export default gameConfig;
