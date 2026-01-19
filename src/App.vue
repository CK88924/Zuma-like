<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import * as Phaser from 'phaser';
import { MainScene } from './game/scenes/MainScene';

// Define the partial config to avoid type errors before full setup
const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#222222', // Darker background to see track better
  scene: [MainScene],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 },
      debug: false
    }
  }
};

const gameInstance = ref<Phaser.Game | null>(null);

onMounted(() => {
  console.log('Initializing Phaser Game...');
  gameInstance.value = new Phaser.Game(gameConfig);
});

onUnmounted(() => {
  if (gameInstance.value) {
    console.log('Destroying Phaser Game instance...');
    gameInstance.value.destroy(true); // true = removes canvas
    gameInstance.value = null;
  }
});
</script>

<template>
  <div class="container-fluid vh-100 p-0 bg-dark d-flex justify-content-center align-items-center">
    <div class="position-relative">
       <div id="game-container"></div>
       <div class="ui-overlay position-absolute top-0 start-0 w-100 p-3 text-white pointer-events-none">
         <h1 class="display-6">Zuma-like Game</h1>
       </div>
    </div>
  </div>
</template>

<style scoped>
#game-container {
  /* Phaser handles canvas size, this container just wraps it */
  box-shadow: 0 0 20px rgba(0,0,0,0.5);
  background-color: #000;
}

/* Helper to allow clicks to pass through overlay */
.pointer-events-none {
  pointer-events: none;
}
</style>
