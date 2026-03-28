/**
 * useGameAssets Composable
 * Proporciona acceso a los assets y configuración del juego actual
 */
import { inject } from 'vue';
import { getGameLoader } from '../utils/gameLoader';

export function useGameAssets() {
  const gameLoader = inject('gameLoader', getGameLoader());

  const getHeroSprite = (heroId, position = 'middle') => {
    return gameLoader.getAssetPath('sprites', `heroes/${heroId}-${position}.png`);
  };

  const getEnemySprite = (enemyId) => {
    return gameLoader.getAssetPath('sprites', `enemies/${enemyId}.gif`);
  };

  const getMusic = (track) => {
    return gameLoader.getAssetPath('music', `${track}.mp3`);
  };

  const getSoundEffect = (effectName) => {
    return gameLoader.getAssetPath('effects', `${effectName}.mp3`);
  };

  const getImage = (imageName) => {
    return gameLoader.getAssetPath('images', imageName);
  };

  const getGameConfig = () => {
    return gameLoader.getConfig();
  };

  const getHeroes = () => {
    return gameLoader.getHeroes();
  };

  const getEnemies = () => {
    return gameLoader.getEnemies();
  };

  return {
    getHeroSprite,
    getEnemySprite,
    getMusic,
    getSoundEffect,
    getImage,
    getGameConfig,
    getHeroes,
    getEnemies,
    gameLoader
  };
}

export default useGameAssets;
