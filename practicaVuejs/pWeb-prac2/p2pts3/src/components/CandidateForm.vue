<template>
  <div class="candidate-form">
    <h2>Buscar Candidato</h2>
    
    <div class="form-container">
      <!-- Fotografía -->
      <div class="photo-section">
        <img 
          v-if="candidate.photo" 
          :src="candidate.photo" 
          :alt="`${candidate.firstName} ${candidate.lastName}`"
          class="candidate-photo"
        />
        <div v-else class="photo-placeholder">
          Sin foto
        </div>
      </div>

      <!-- Formulario de datos -->
      <div class="form-fields">
        <div class="form-group">
          <label>Título:</label>
          <input type="text" v-model="candidate.title" readonly />
        </div>

        <div class="form-group">
          <label>Nombre:</label>
          <input type="text" v-model="candidate.firstName" readonly />
        </div>

        <div class="form-group">
          <label>Apellido:</label>
          <input type="text" v-model="candidate.lastName" readonly />
        </div>

        <div class="form-group">
          <label>Email:</label>
          <input type="text" v-model="candidate.email" readonly />
        </div>

        <div class="form-group">
          <label>Teléfono:</label>
          <input type="text" v-model="candidate.phone" readonly />
        </div>

        <!-- Botones -->
        <div class="button-group">
          <button @click="handleSearch" class="btn-search">
            Buscar
          </button>
          <button 
            @click="handleAdd" 
            :disabled="!hasCandidate"
            class="btn-add"
          >
            Agregar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
/**
 * Componente Presentacional - CandidateForm
 * Responsabilidades:
 * - Renderizar UI del formulario basado en props
 * - Emitir eventos al componente padre
 * - Validación simple de UI (deshabilitar botón si no hay candidato)
 * 
 * NO contiene:
 * - Llamadas directas a APIs
 * - Lógica de negocio compleja
 */
export default {
  name: 'CandidateForm',
  
  props: {
    candidate: {
      type: Object,
      default: () => ({
        photo: '',
        title: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      })
    }
  },

  computed: {
    hasCandidate() {
      return this.candidate.firstName && this.candidate.lastName;
    }
  },

  methods: {
    handleSearch() {
      // Emite evento al padre para que busque un candidato
      this.$emit('search');
    },

    handleAdd() {
      // Emite evento al padre con los datos del candidato
      if (this.hasCandidate) {
        this.$emit('add', this.candidate);
      }
    }
  }
};
</script>

<style scoped>
.candidate-form {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

h2 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.form-container {
  display: flex;
  gap: 30px;
}

.photo-section {
  flex-shrink: 0;
}

.candidate-photo {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #42b983;
}

.photo-placeholder {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  border: 3px dashed #ddd;
}

.form-fields {
  flex-grow: 1;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #555;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background-color: #f9f9f9;
}

.button-group {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

button {
  padding: 12px 30px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-search {
  background-color: #42b983;
  color: white;
}

.btn-search:hover {
  background-color: #359268;
}

.btn-add {
  background-color: #3498db;
  color: white;
}

.btn-add:hover:not(:disabled) {
  background-color: #2980b9;
}

.btn-add:disabled {
  background-color: #bdc3c7;
  cursor: not-allowed;
}
</style>
