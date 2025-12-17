<template>
  <div class="pokemon-game">
    <h1>Juego POKEMON</h1>
    
    <!-- Indicadores de puntaje e intentos -->
    <div class="score-container">
      <div class="score-item">
        <strong>Puntaje:</strong> {{ score }}
      </div>
      <div class="score-item">
        <strong>Intento:</strong> {{ attempts }}
      </div>
    </div>

    <!-- Tres instancias del componente PokemonCard -->
    <div class="cards-container">
      <PokemonCard
        v-for="(pokemon, index) in pokemons"
        :key="index"
        :imageUrl="pokemon.image"
        :pokemonName="pokemon.name"
      />
    </div>

    <!-- Componente de mensajes del juego -->
    <GameMessage
      :show="showMessage"
      :message1="gameMessage.line1"
      :message2="gameMessage.line2"
      :type="gameMessage.type"
    />

    <!-- Botón JUGAR -->
    <button 
      class="play-button" 
      @click="play"
      :disabled="gameEnded"
    >
      JUGAR
    </button>
  </div>
</template>

<script>
import PokemonCard from '@/components/PokemonCard.vue';
import GameMessage from '@/components/GameMessage.vue';
import pokemonClient from '@/clients/pokemonClient';

/**
 * Componente contenedor del juego de Pokémon
 * Responsabilidad: Manejar estado, coordinar componentes y llamar a servicios
 */
export default {
  name: 'PokemonGame',
  components: {
    PokemonCard,
    GameMessage
  },
  data() {
    return {
      score: 0,
      attempts: 0,
      pokemons: [
        { 
          id: 0, 
          name: 'XXXXXXXXXXX', 
          image: 'https://placehold.co/200x200/000000/000000.png' 
        },
        { 
          id: 0, 
          name: 'XXXXXXXXXXX', 
          image: 'https://placehold.co/200x200/000000/000000.png' 
        },
        { 
          id: 0, 
          name: 'XXXXXXXXXXX', 
          image: 'https://placehold.co/200x200/000000/000000.png' 
        }
      ],
      showMessage: false,
      gameMessage: {
        line1: '',
        line2: '',
        type: 'info'
      },
      gameEnded: false,
      pokemonPool: [1, 4, 7, 25] // Pool fijo de 4 Pokémon para alta probabilidad de coincidencia
    }
  },
  methods: {
    /**
     * Método principal del juego - se ejecuta al hacer clic en JUGAR
     */
    async play() {
      // Incrementar intentos
      this.attempts++;

      try {
        // Obtener 3 Pokémon aleatorios del cliente
        this.pokemons = await pokemonClient.getRandomPokemons(3, this.pokemonPool);

        // Calcular puntaje basado en coincidencias
        const points = this.calculateScore();
        this.score += points;

        // Verificar condiciones de victoria o derrota
        this.checkGameStatus();

      } catch (error) {
        console.error('Error al jugar:', error);
        this.showErrorMessage();
      }
    },

    /**
     * Calcula el puntaje según las coincidencias
     * @returns {number} Puntos obtenidos
     */
    calculateScore() {
      const ids = this.pokemons.map(p => p.id);
      
      // Contar coincidencias
      const counts = {};
      ids.forEach(id => {
        counts[id] = (counts[id] || 0) + 1;
      });

      const maxCount = Math.max(...Object.values(counts));

      // 3 iguales = 5 puntos, 2 iguales = 2 puntos, 0 iguales = 0 puntos
      if (maxCount === 3) {
        return 5;
      } else if (maxCount === 2) {
        return 2;
      } else {
        return 0;
      }
    },

    /**
     * Verifica el estado del juego (victoria o derrota)
     */
    checkGameStatus() {
      // Escenario B: Ganador (10 o más puntos)
      if (this.score >= 10) {
        this.showWinMessage();
        this.gameEnded = true;
        return;
      }

      // Escenario A: Juego terminado (5 intentos sin llegar a 10 puntos)
      if (this.attempts >= 5 && this.score < 10) {
        this.showLoseMessage();
        this.gameEnded = true;
        return;
      }

      // Si no hay victoria ni derrota, ocultar mensaje
      this.showMessage = false;
    },

    /**
     * Muestra mensaje de victoria
     */
    showWinMessage() {
      this.gameMessage = {
        line1: `Puntaje: ${this.score}`,
        line2: 'Felicitaciones has ganado un premio de $10.000,00',
        type: 'win'
      };
      this.showMessage = true;
    },

    /**
     * Muestra mensaje de derrota
     */
    showLoseMessage() {
      this.gameMessage = {
        line1: 'Ha utilizado tus 5 intentos',
        line2: 'El juego a terminado, inténtelo otra vez',
        type: 'lose'
      };
      this.showMessage = true;
    },

    /**
     * Muestra mensaje de error
     */
    showErrorMessage() {
      this.gameMessage = {
        line1: 'Error',
        line2: 'No se pudieron cargar los Pokémon. Intenta nuevamente.',
        type: 'lose'
      };
      this.showMessage = true;
    }
  }
}
</script>

<style scoped>
.pokemon-game {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  text-align: center;
  font-family: Arial, sans-serif;
}

h1 {
  color: #ffcb05;
  text-shadow: 2px 2px 4px #2a75bb;
  font-size: 48px;
  margin-bottom: 30px;
}

.score-container {
  display: flex;
  justify-content: center;
  gap: 40px;
  margin-bottom: 30px;
  font-size: 24px;
}

.score-item {
  background-color: #f0f0f0;
  padding: 15px 30px;
  border-radius: 10px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.cards-container {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin: 30px 0;
}

.play-button {
  background-color: #ffcb05;
  color: #2a75bb;
  font-size: 24px;
  font-weight: bold;
  padding: 15px 50px;
  border: 3px solid #2a75bb;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
}

.play-button:hover:not(:disabled) {
  background-color: #2a75bb;
  color: #ffcb05;
  transform: scale(1.05);
}

.play-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
