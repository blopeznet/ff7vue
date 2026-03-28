import { createApp } from 'vue';
import { createPinia } from 'pinia';
import './style.css';
import App from './App.vue';
import router from './router';
import i18n from './i18n'
import '../public/styles/app.css'; // importa tu archivo de estilos de transición
import { initializeGameLoader } from './utils/gameLoader';


const pinia = createPinia();
const app = createApp(App);

// Inicializar GameLoader como inyectable global
const gameLoader = initializeGameLoader('ff7');
app.provide('gameLoader', gameLoader);

app.use(i18n); 
app.use(pinia); 
app.use(router); 
app.mount('#app'); 
 
