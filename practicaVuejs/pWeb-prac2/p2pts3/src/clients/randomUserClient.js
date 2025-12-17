import axios from 'axios';

const API_URL = 'https://randomuser.me/api/';

/**
 * Cliente para la API de RandomUser
 * Capa de Servicio - Responsable de:
 * - Comunicación con API externa
 * - Transformación de datos (mapeo)
 * - Manejo de errores
 */
export default {
  /**
   * Obtiene un usuario aleatorio de la API
   * @returns {Promise<Object>} Datos del candidato mapeados
   */
  async fetchRandomUser() {
    try {
      const response = await axios.get(API_URL);
      const user = response.data.results[0];
      
      // Mapeo de datos de la API al modelo de la aplicación
      return {
        photo: user.picture.large,
        title: user.name.title,
        firstName: user.name.first,
        lastName: user.name.last,
        email: user.email, // Atributo 5
        phone: user.phone  // Atributo 6
      };
    } catch (error) {
      console.error('Error al obtener usuario de la API:', error);
      throw new Error('No se pudo obtener el candidato. Intente nuevamente.');
    }
  }
};
