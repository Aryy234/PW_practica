import axios from 'axios';

const API_URL = 'https://yesno.wtf/api';

/**
 * Cliente para consumir la API de YesNo
 * Responsabilidad: Comunicación con API externa y manejo de errores
 */
export const yesNoApi = {
  /**
   * Obtiene una respuesta aleatoria de la API
   * @returns {Promise<{answer: string, image: string}>}
   */
  async getAnswer() {
    try {
      const response = await axios.get(API_URL);
      return {
        answer: response.data.answer,
        image: response.data.image
      };
    } catch (error) {
      console.error('Error al consumir la API:', error);
      throw new Error('No se pudo obtener la respuesta de la API');
    }
  },

  /**
   * Obtiene múltiples respuestas de la API
   * @param {number} count - Cantidad de respuestas a obtener
   * @returns {Promise<Array<{answer: string, image: string}>>}
   */
  async getMultipleAnswers(count = 3) {
    try {
      const promises = Array(count).fill(null).map(() => this.getAnswer());
      return await Promise.all(promises);
    } catch (error) {
      console.error('Error al obtener múltiples respuestas:', error);
      throw error;
    }
  }
};
