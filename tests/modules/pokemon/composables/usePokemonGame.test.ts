import { flushPromises } from '@vue/test-utils';
import MockAdapter from 'axios-mock-adapter';
import confetti from 'canvas-confetti';

import { usePokemonGame } from '@pokemon/composables/usePokemonGame';
import { withSetup } from '../../../utils/with-setup';
import { pokemonListFake } from '../../../data/fake-pokemons';
import { GameStatus } from '@pokemon/interfaces/game-status.enum';
import { pokemonApi } from '@/modules/pokemon/api/pokemonApi';

const mockPokemonApi = new MockAdapter(pokemonApi);

mockPokemonApi.onGet('/?limit=151').reply(200, {
  results: pokemonListFake,
});

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('Tests usePokemonGame', () => {
  test('Should initialize with correct default values', async () => {
    const [results, app] = withSetup(usePokemonGame);

    expect(results.gameStatus.value).toBe(GameStatus.Playing);
    expect(results.isLoading.value).toBe(true);
    expect(results.pokemonOptions.value).toEqual([]);
    expect(results.randomPokemon.value).toBe(undefined);

    await flushPromises();

    expect(results.isLoading.value).toBe(false);
    expect(results.pokemonOptions.value.length).toBe(4);
    expect(results.randomPokemon.value).toEqual({
      id: expect.any(Number),
      name: expect.any(String),
    });
  });

  test('Should correctly handle getNextRound', async () => {
    const [results] = withSetup(usePokemonGame);

    await flushPromises();

    results.gameStatus.value = GameStatus.Won;

    results.getNextRound(5);

    expect(results.gameStatus.value).toBe('playing');
    expect(results.pokemonOptions.value).toHaveLength(5);
  });

  test('Should correctly handle getNextRound returning different pokemons', async () => {
    const [results] = withSetup(usePokemonGame);
    await flushPromises();

    const defaultPokemons = [...results.pokemonOptions.value].map((p) => p.name);
    results.getNextRound(4);
    const newPokemons = [...results.pokemonOptions.value];
    newPokemons.forEach((newPokemon) => {
      expect(defaultPokemons).not.toContain(newPokemon.name);
    });
  });

  test('Should correctly handle a wrong answer', async () => {
    const [results] = withSetup(usePokemonGame);
    await flushPromises();

    const { checkAnswer, gameStatus } = results;

    expect(gameStatus.value).toBe(GameStatus.Playing);
    checkAnswer(100000); // We know this pokemon id doesn't exist.
    expect(gameStatus.value).toBe(GameStatus.Lost);
  });

  test('Should correctly handle a correct answer', async () => {
    const [results] = withSetup(usePokemonGame);
    await flushPromises();

    const { checkAnswer, gameStatus, randomPokemon } = results;

    expect(gameStatus.value).toBe(GameStatus.Playing);
    checkAnswer(randomPokemon.value.id); // We know this pokemon id doesn't exist.
    expect(confetti).toHaveBeenCalled();
    expect(confetti).toHaveBeenCalledWith({
      particleCount: 300,
      spread: 150,
      origin: { y: 0.6 },
    });
    expect(gameStatus.value).toBe(GameStatus.Won);
  });
});
