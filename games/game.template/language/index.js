/**
 * Template Language Loader
 * 
 * INSTRUCCIONES:
 * - Este archivo debe importar todos los idiomas disponibles
 * - Las claves deben ser códigos de idioma estándar (en, es, fr, de, etc.)
 * - Asegúrate de que todos los archivos JSON existan
 */

import en from './en.json';
import es from './es.json';

export const languages = {
  en,
  es
};

export default languages;
