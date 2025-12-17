<template>
  <div class="pokemon-card">
    <img 
      :src="imageUrl" 
      :alt="pokemonName"
      class="pokemon-image"
    />
    <p class="pokemon-name">{{ pokemonName }}</p>
  </div>
</template>

<script>
/**
 * Componente presentacional para mostrar una carta de Pokémon
 * Responsabilidad: Renderizar UI basada en props (imagen y nombre)
 */
export default {
  name: 'PokemonCard',
  props: {
    imageUrl: {
      type: String,
      required: true,
      default: 'https://placehold.co/200x200/000000/000000.png'
    },
    pokemonName: {
      type: String,
      required: true,
      default: 'XXXXXXXXXXX'
    }
  }
}
</script>

<style scoped>
.pokemon-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 10px;
}

.pokemon-image {
  width: 200px;
  height: 200px;
  object-fit: contain;
  background-color: #f0f0f0;
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.pokemon-name {
  margin-top: 10px;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  color: #333;
}
</style>
