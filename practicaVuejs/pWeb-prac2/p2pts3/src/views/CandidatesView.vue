<template>
  <div class="candidates-view">
    <h1>Aprobación de Candidatos</h1>
    
    <!-- Componente 1: Formulario de búsqueda -->
    <CandidateForm 
      :candidate="currentCandidate"
      @search="searchCandidate"
      @add="addCandidate"
    />
    
    <!-- Componente 2: Tabla de candidatos -->
    <CandidateTable :candidates="candidatesList" />
  </div>
</template>

<script>
import CandidateForm from '@/components/CandidateForm.vue';
import CandidateTable from '@/components/CandidateTable.vue';
import randomUserClient from '@/clients/randomUserClient';

/**
 * Vista Contenedora - CandidatesView
 * Responsabilidades:
 * - Manejar estado de la aplicación (currentCandidate, candidatesList)
 * - Llamar a servicios (clients) para obtener datos
 * - Coordinar comunicación entre componentes hijos
 * - Manejo de errores y feedback al usuario
 */
export default {
  name: 'CandidatesView',
  
  components: {
    CandidateForm,
    CandidateTable
  },

  data() {
    return {
      // Estado: Candidato actual en el formulario
      currentCandidate: {
        photo: '',
        title: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      },
      // Estado: Lista de candidatos agregados
      candidatesList: []
    };
  },

  methods: {
    /**
     * Busca un nuevo candidato aleatorio desde la API
     * Llama al servicio (client) y actualiza el estado
     */
    async searchCandidate() {
      try {
        this.currentCandidate = await randomUserClient.fetchRandomUser();
      } catch (error) {
        alert('Error al buscar candidato: ' + error.message);
      }
    },

    /**
     * Agrega el candidato actual a la lista
     * @param {Object} candidate - Datos del candidato a agregar
     */
    addCandidate(candidate) {
      // Clonar el objeto para evitar referencias
      const candidateToAdd = { ...candidate };
      
      // Agregar a la lista
      this.candidatesList.push(candidateToAdd);
      
      // Limpiar el formulario
      this.currentCandidate = {
        photo: '',
        title: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: ''
      };
    }
  }
};
</script>

<style scoped>
.candidates-view {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
  font-size: 2.5em;
}
</style>
