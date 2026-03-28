import { createI18n } from 'vue-i18n'

// Import default FF7 language files as fallback
import en from "../language/en.json";
import es from "../language/es.json";

const i18n = createI18n({
    legacy: false,
    locale: "en",
    fallbackLocale: "en",
    messages: {
        "en": en,
        "es": es
    }
})

/**
 * Actualiza los mensajes de i18n dinámicamente
 * Llamar después de cargar GameLoader
 */
export async function updateI18nMessages(gameLoader) {
    try {
        const gameLanguages = gameLoader.getLanguages();
        
        // Actualizar mensajes para cada idioma disponible
        Object.keys(gameLanguages).forEach(locale => {
            i18n.global.setLocaleMessage(locale, gameLanguages[locale]);
        });
        
        console.log('i18n messages updated with game data');
        return true;
    } catch (error) {
        console.error('Error updating i18n messages:', error);
        return false;
    }
}

export default i18n