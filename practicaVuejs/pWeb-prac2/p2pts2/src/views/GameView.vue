<template>
  <div class="game-view">
    <h1>Juego Yes/No</h1>
    
    <div class="game-info">
      <div class="info-item">
        <span class="label">Puntos:</span>
        <span class="value">{{ points }}</span>
      </div>
      <div class="info-item">
        <span class="label">Intentos:</span>
        <span class="value">{{ attempts }} / 5</span>
      </div>
    </div>

    <div class="cards-container">
      <GameCard 
        v-for="(card, index) in cards" 
        :key="index"
        :imageUrl="card.image"
        :answer="card.answer"
      />
    </div>

    <button 
      @click="playGame" 
      :disabled="gameOver"
      class="play-button"
    >
      {{ buttonText }}
    </button>

    <div v-if="gameOver" class="game-result">
      <h2 :class="hasWon ? 'victory' : 'defeat'">
        {{ resultMessage }}
      </h2>
      <button @click="resetGame" class="reset-button">
        Jugar de Nuevo
      </button>
    </div>
  </div>
</template>

<script>
import GameCard from '../components/GameCard.vue';
import { yesNoApi } from '../clients/yesNoApi';

/**
 * Vista principal del juego (Container Component)
 * Responsabilidad: Manejar estado, llamar servicios, coordinar componentes
 */
export default {
  name: 'GameView',
  components: {
    GameCard
  },
  data() {
    return {
      cards: [
        { image: '', answer: '' },
        { image: '', answer: '' },
        { image: '', answer: '' }
      ],
      points: 0,
      attempts: 0,
      maxAttempts: 5,
      gameOver: false,
      hasWon: false
    };
  },
  computed: {
    buttonText() {
      if (this.gameOver) {
        return this.hasWon ? '¡GANASTE!' : 'JUEGO TERMINADO';
      }
      return this.attempts === 0 ? 'JUGAR' : 'JUGAR OTRA VEZ';
    },
    resultMessage() {
      if (this.hasWon) {
        return `¡VICTORIA! Conseguiste ${this.points} puntos en ${this.attempts} intentos`;
      }
      return `Game Over. Conseguiste ${this.points} puntos en ${this.attempts} intentos`;
    }
  },
  methods: {
    async playGame() {
      if (this.gameOver) return;

      try {
        // Incrementar intentos
        this.attempts++;

        // Consumir API 3 veces
        const results = await yesNoApi.getMultipleAnswers(3);
        
        // Actualizar las cartas con los resultados
        this.cards = results.map(result => ({
          image: result.image,
          answer: result.answer
        }));

        // Calcular puntos según las reglas
        const yesCount = this.cards.filter(card => card.answer === 'yes').length;
        const earnedPoints = this.calculatePoints(yesCount);
        this.points += earnedPoints;

        // Verificar condiciones de fin de juego
        this.checkGameOver();

      } catch (error) {
        console.error('Error al jugar:', error);
        alert('Hubo un error al obtener los datos. Intenta de nuevo.');
        this.attempts--; // Revertir el intento si hubo error
      }
    },
    calculatePoints(yesCount) {
      switch (yesCount) {
        case 3:
          return 5;
        case 2:
          return 2;
        case 1:
          return 1;
        default:
          return 0;
      }
    },
    checkGameOver() {
      // Victoria: 10 o más puntos
      if (this.points >= 10) {
        this.gameOver = true;
        this.hasWon = true;
        return;
      }

      // Derrota: 5 intentos sin llegar a 10 puntos
      if (this.attempts >= this.maxAttempts) {
        this.gameOver = true;
        this.hasWon = false;
      }
    },
    resetGame() {
      this.cards = [
        { image: '', answer: '' },
        { image: '', answer: '' },
        { image: '', answer: '' }
      ];
      this.points = 0;
      this.attempts = 0;
      this.gameOver = false;
      this.hasWon = false;
    }
  }
}
</script>

<style scoped>
.game-view {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.game-info {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 30px;
}

.info-item {
  font-size: 20px;
}

.label {
  font-weight: bold;
  color: #42b983;
  margin-right: 10px;
}

.value {
  font-size: 24px;
  color: #2c3e50;
  font-weight: bold;
}

.cards-container {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.play-button {
  display: block;
  margin: 0 auto;
  padding: 15px 40px;
  font-size: 20px;
  font-weight: bold;
  color: white;
  background-color: #42b983;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.play-button:hover:not(:disabled) {
  background-color: #359268;
}

.play-button:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.game-result {
  margin-top: 30px;
  text-align: center;
}

.game-result h2 {
  font-size: 28px;
  margin-bottom: 20px;
}

.victory {
  color: #42b983;
}

.defeat {
  color: #e74c3c;
}

.reset-button {
  padding: 12px 30px;
  font-size: 18px;
  font-weight: bold;
  color: white;
  background-color: #3498db;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.reset-button:hover {
  background-color: #2980b9;
}
</style>
