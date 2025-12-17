import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

/**
 * Cliente para interactuar con la PokeAPI
 * Responsabilidad: Comunicación con API externa y transformación de datos
 */
class PokemonClient {
  /**
   * Obtiene los datos de un Pokémon por su ID
   * @param {number} id - ID del Pokémon
   * @returns {Promise<Object>} Datos del Pokémon transformados
   */
  async getPokemonById(id) {
    try {
      const response = await axios.get(`${BASE_URL}/${id}`);
      return this.transformPokemonData(response.data, id);
    } catch (error) {
      console.error(`Error al obtener Pokémon con ID ${id}:`, error);
      throw new Error(`No se pudo obtener el Pokémon con ID ${id}`);
    }
  }

  /**
   * Obtiene múltiples Pokémon aleatorios de un conjunto fijo
   * @param {number} count - Cantidad de Pokémon a obtener
   * @param {Array<number>} pokemonPool - Pool de IDs disponibles
   * @returns {Promise<Array>} Array de Pokémon
   */
  async getRandomPokemons(count = 3, pokemonPool = [1, 4, 7, 25]) {
    try {
      const selectedIds = [];
      
      // Seleccionar IDs aleatorios del pool
      for (let i = 0; i < count; i++) {
        const randomIndex = Math.floor(Math.random() * pokemonPool.length);
        selectedIds.push(pokemonPool[randomIndex]);
      }

      // Obtener los datos de cada Pokémon
      const pokemonPromises = selectedIds.map(id => this.getPokemonById(id));
      return await Promise.all(pokemonPromises);
    } catch (error) {
      console.error('Error al obtener Pokémon aleatorios:', error);
      throw new Error('No se pudieron obtener los Pokémon');
    }
  }

  /**
   * Transforma los datos de la API al formato necesario
   * @param {Object} data - Datos crudos de la API
   * @param {number} id - ID del Pokémon
   * @returns {Object} Datos transformados
   */
  transformPokemonData(data, id) {
    return {
      id: data.id,
      name: data.name.toUpperCase(),
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${id}.svg`
    };
  }
}

export default new PokemonClient();
