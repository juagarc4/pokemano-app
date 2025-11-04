<template>
  <section
    v-if="isLoading || randomPokemon?.id === null"
    class="flex flex-col justify-center items-center w-screen h-screen"
  >
    <h1 class="text-3xl">Wait please</h1>
    <h3 class="animate-pulse">Loading Pokemons...</h3>
  </section>
  <section v-else class="flex flex-col justify-center items-center w-screen h-screen">
    <h1 class="m-5">Which Pokemon is it?</h1>

    <h3 v-if="gameStatus === GameStatus.Playing" class="capitalize mb-5 bold">
      You're {{ gameStatus }}
    </h3>
    <button
      v-else
      class="capitalize mb-5 bold bg-blue-950 text-white hover:bg-blue-400"
      data-test-id="btn-new-game"
      @click="getNextRound(4)"
    >
      Next round
    </button>

    <!-- Pokemon Picture-->
    <PokemonPicture
      :pokemon-id="randomPokemon.id"
      :show-pokemon="gameStatus !== GameStatus.Playing"
    />
    <h3 v-if="gameStatus === GameStatus.Won" class="capitalize m-5 bold text-green-600 text-2xl">
      Congrats. You {{ gameStatus }} !!!
    </h3>
    <h3 v-if="gameStatus === GameStatus.Lost" class="capitalize m-5 bold text-red-600 text-2xl">
      Sorry. You {{ gameStatus }} !!!
    </h3>

    <!-- Pokemon Options-->
    <PokemonOptions
      :options="options"
      :block-selection="gameStatus !== GameStatus.Playing"
      :correct-answer="randomPokemon.id"
      @selected-option="checkAnswer"
    />
  </section>
</template>

<script setup lang="ts">
import PokemonPicture from '@pokemon/components/PokemonPicture.vue';
import PokemonOptions from '@pokemon/components/PokemonOptions.vue';
import { usePokemonGame } from '@pokemon/composables/usePokemonGame';
import { GameStatus } from '@pokemon/interfaces';

const {
  randomPokemon,
  gameStatus,
  isLoading,
  pokemonOptions: options,
  checkAnswer,
  getNextRound,
} = usePokemonGame();

defineEmits<{
  getNextRound: [];
}>();
</script>

<style scoped>
@reference '@/assets/styles.css';

button {
  @apply shadow-md rounded-lg p-3 m-2 cursor-pointer w-40 text-center transition-all;
}
</style>
