/**
 * GameLoader Service
 * Maneja la carga dinámica de configuración, datos e idiomas de cada juego
 */

class GameLoader {
  constructor(gameId = 'ff7') {
    this.gameId = gameId;
    this.config = null;
    this.heroesData = null;
    this.enemiesData = null;
    this.languages = null;
  }

  /**
   * Carga toda la configuración del juego
   */
  async loadAll() {
    try {
      await Promise.all([
        this.loadConfig(),
        this.loadHeroes(),
        this.loadEnemies(),
        this.loadLanguages()
      ]);
      console.log(`Game "${this.gameId}" loaded successfully`);
      return true;
    } catch (error) {
      console.error(`Error loading game "${this.gameId}":`, error);
      return false;
    }
  }

  /**
   * Carga la configuración del juego
   */
  async loadConfig() {
    try {
      const module = await import(`../../games/${this.gameId}/config.js`);
      this.config = module.gameConfig || module.default;
      return this.config;
    } catch (error) {
      console.error(`Error loading config for ${this.gameId}:`, error);
      throw error;
    }
  }

  /**
   * Carga los datos de héroes
   */
  async loadHeroes() {
    try {
      const module = await import(`../../games/${this.gameId}/data/heroes.json`);
      this.heroesData = module.default || module;
      return this.heroesData;
    } catch (error) {
      console.error(`Error loading heroes for ${this.gameId}:`, error);
      throw error;
    }
  }

  /**
   * Carga los datos de enemigos
   */
  async loadEnemies() {
    try {
      const module = await import(`../../games/${this.gameId}/data/enemies.json`);
      this.enemiesData = module.default || module;
      return this.enemiesData;
    } catch (error) {
      console.error(`Error loading enemies for ${this.gameId}:`, error);
      throw error;
    }
  }

  /**
   * Carga los idiomas disponibles
   */
  async loadLanguages() {
    try {
      const module = await import(`../../games/${this.gameId}/language/index.js`);
      this.languages = module.languages || module.default || module;
      return this.languages;
    } catch (error) {
      console.error(`Error loading languages for ${this.gameId}:`, error);
      throw error;
    }
  }

  /**
   * Carga datos específicos por nombre
   */
  async loadData(dataType) {
    try {
      const module = await import(`../../games/${this.gameId}/data/${dataType}.json`);
      return module.default || module;
    } catch (error) {
      console.error(`Error loading ${dataType} for ${this.gameId}:`, error);
      throw error;
    }
  }

  /**
   * Retorna la ruta del asset del juego
   */
  getAssetPath(type, filename) {
    return `/games/${this.gameId}/assets/${type}/${filename}`;
  }

  /**
   * Retorna la configuración
   */
  getConfig() {
    return this.config;
  }

  /**
   * Retorna los héroes
   */
  getHeroes() {
    return this.heroesData;
  }

  /**
   * Retorna los enemigos
   */
  getEnemies() {
    return this.enemiesData;
  }

  /**
   * Retorna los idiomas
   */
  getLanguages() {
    return this.languages;
  }

  /**
   * Cambia el juego actual
   */
  switchGame(gameId) {
    this.gameId = gameId;
    this.config = null;
    this.heroesData = null;
    this.enemiesData = null;
    this.languages = null;
  }
}

// Singleton instance
let gameLoaderInstance = null;

export function initializeGameLoader(gameId = 'ff7') {
  if (!gameLoaderInstance) {
    gameLoaderInstance = new GameLoader(gameId);
  } else {
    gameLoaderInstance.switchGame(gameId);
  }
  return gameLoaderInstance;
}

export function getGameLoader() {
  if (!gameLoaderInstance) {
    gameLoaderInstance = new GameLoader();
  }
  return gameLoaderInstance;
}

export default GameLoader;
