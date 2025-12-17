<template>
  <div class="game-card">
    <div class="image-container">
      <img v-if="imageUrl" :src="imageUrl" :alt="answer" />
      <div v-else class="placeholder">?</div>
    </div>
    <div class="answer-container">
      <p class="hidden-text">{{ answer || '?' }}</p>
    </div>
  </div>
</template>

<script>
/**
 * Componente presentacional para mostrar una carta del juego
 * Responsabilidad: Renderizar UI basada en props (imagen y respuesta)
 */
export default {
  name: 'GameCard',
  props: {
    imageUrl: {
      type: String,
      default: ''
    },
    answer: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.game-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 2px solid #42b983;
  border-radius: 10px;
  padding: 15px;
  background-color: #f9f9f9;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  min-width: 200px;
}

.image-container {
  width: 180px;
  height: 180px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.placeholder {
  font-size: 64px;
  color: #ccc;
  font-weight: bold;
}

.answer-container {
  margin-top: 10px;
}

.hidden-text {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
  text-transform: uppercase;
  margin: 0;
}
</style>
