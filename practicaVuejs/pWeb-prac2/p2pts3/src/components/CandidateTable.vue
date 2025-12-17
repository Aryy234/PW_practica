<template>
  <div class="candidate-table">
    <h2>Lista de Candidatos</h2>
    
    <div v-if="candidates.length === 0" class="empty-state">
      No hay candidatos agregados. Use el botón "Agregar" para añadir candidatos a la lista.
    </div>

    <table v-else>
      <thead>
        <tr>
          <th>Título</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Email</th>
          <th>Teléfono</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(candidate, index) in candidates" :key="index">
          <td>{{ candidate.title }}</td>
          <td>{{ candidate.firstName }}</td>
          <td>{{ candidate.lastName }}</td>
          <td>{{ candidate.email }}</td>
          <td>{{ candidate.phone }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
/**
 * Componente Presentacional - CandidateTable
 * Responsabilidades:
 * - Renderizar lista de candidatos basada en props
 * - Mostrar estado vacío cuando no hay datos
 * 
 * NO contiene:
 * - Lógica de negocio
 * - Llamadas a APIs
 * - Manejo de estado complejo
 */
export default {
  name: 'CandidateTable',
  
  props: {
    candidates: {
      type: Array,
      default: () => []
    }
  }
};
</script>

<style scoped>
.candidate-table {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #999;
  font-style: italic;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background-color: #42b983;
  color: white;
}

th {
  padding: 12px;
  text-align: left;
  font-weight: bold;
}

tbody tr {
  border-bottom: 1px solid #eee;
  transition: background-color 0.2s;
}

tbody tr:hover {
  background-color: #f5f5f5;
}

tbody tr:last-child {
  border-bottom: none;
}

td {
  padding: 12px;
  color: #555;
}
</style>
