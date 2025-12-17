<template>
  <div id="app">
    <PokemonGame />
  </div>
</template>

<script>
import PokemonGame from './views/PokemonGame.vue'

export default {
  name: 'App',
  components: {
    PokemonGame
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

body {
  margin: 0;
  padding: 0;
}
</style>
