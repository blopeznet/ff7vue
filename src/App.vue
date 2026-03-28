<script setup>
//Import and vars
import { onMounted, onUnmounted, ref, inject } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import { useAppStore } from '../src/stores/app'
import { updateI18nMessages } from '../src/i18n/index'
import Fight from './views/Fight.vue';

const appStore = useAppStore();
const router = useRouter();
const gameLoader = inject('gameLoader');

appStore.setRouter(router);
const isOpen = ref(false);
const audioPlayer = ref(null);

onMounted(async () => {
  // Inicializar y cargar datos del juego
  try {
    const loaded = await gameLoader.loadAll();
    if (loaded) {
      // Actualizar i18n con los idiomas del juego
      await updateI18nMessages(gameLoader);
      console.log('Game initialized successfully');
    }
  } catch (error) {
    console.error('Error initializing game:', error);
  }

  window.addEventListener("resize", handleOrientationChange);
  handleOrientationChange();
});

onUnmounted(() => {
  window.removeEventListener("resize", handleOrientationChange);
});

const handleOrientationChange = () => {
  if (window.innerWidth > window.innerHeight) {
    isOpen.value = false;
  } else {
    isOpen.value = true;
  }
}

const getTransitionName = () => {
  return appStore.applyFightAnimation ? 'blur-rotate-fight' : 'fade';
};

</script>

<template>
  <div>
    <Suspense>
      <div class="container">
        <router-view v-slot="{ Component }">
          <transition :name="getTransitionName()" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
        <div class="dialog-box-screen" v-if="isOpen">
        </div>
      </div>
      <template #fallback>
      </template>
    </Suspense>
  </div>
</template>

<style scoped>
@import '../public/styles/app.css'
</style>

