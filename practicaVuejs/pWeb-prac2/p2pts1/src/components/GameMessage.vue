<template>
  <div v-if="show" class="game-message" :class="messageClass">
    <p class="message-line1">{{ message1 }}</p>
    <p class="message-line2">{{ message2 }}</p>
  </div>
</template>

<script>
/**
 * Componente presentacional para mostrar mensajes del juego
 * Responsabilidad: Renderizar mensajes basados en props
 */
export default {
  name: 'GameMessage',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    message1: {
      type: String,
      default: ''
    },
    message2: {
      type: String,
      default: ''
    },
    type: {
      type: String,
      default: 'info', // 'win', 'lose', 'info'
      validator: (value) => ['win', 'lose', 'info'].includes(value)
    }
  },
  computed: {
    messageClass() {
      return {
        'message-win': this.type === 'win',
        'message-lose': this.type === 'lose'
      };
    }
  }
}
</script>

<style scoped>
.game-message {
  margin: 20px auto;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
  max-width: 600px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.message-win {
  background-color: #e3f2fd;
  border: 2px solid #2196f3;
  color: #1976d2;
}

.message-lose {
  background-color: #ffebee;
  border: 2px solid #f44336;
  color: #c62828;
}

.message-line1 {
  font-size: 20px;
  font-weight: bold;
  margin: 0 0 10px 0;
}

.message-line2 {
  font-size: 18px;
  margin: 0;
}
</style>
