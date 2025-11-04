import { mount } from '@vue/test-utils';
import type { Mock } from 'vitest';
import PokemonGame from '@pokemon/pages/PokemonGame.vue';
import { usePokemonGame } from '@pokemon/composables/usePokemonGame';
import { GameStatus } from '@/modules/pokemon/interfaces';
import PokemonOptions from '@/modules/pokemon/components/PokemonOptions.vue';

vi.mock('@pokemon/composables/usePokemonGame', () => ({
  usePokemonGame: vi.fn(),
}));

const pokemonsOptions = [
  {
    name: 'bulbasaur',
    id: 1,
  },
  {
    name: 'ivysaur',
    id: 2,
  },
  {
    name: 'venusaur',
    id: 3,
  },
  {
    name: 'charmander',
    id: 4,
  },
];

describe('<PokemonGame/>', () => {
  test('Should initialize with default values', () => {
    (usePokemonGame as Mock).mockReturnValue({
      randomPokemon: null,
      gameStatus: GameStatus.Playing,
      isLoading: true,
      pokemonOptions: [],
      checkAnswer: vi.fn(),
      getNextRound: vi.fn(),
    });
    const wrapper = mount(PokemonGame);

    expect(wrapper.get('h1').text()).toBe('Wait please');
    expect(wrapper.get('h1').classes()).toEqual(['text-3xl']);

    expect(wrapper.get('h3').text()).toBe('Loading Pokemons...');
    expect(wrapper.get('h3').classes()).toEqual(['animate-pulse']);
  });
  test('Should render <PokemonPicture/> and <PokemonOptions/>', () => {
    (usePokemonGame as Mock).mockReturnValue({
      randomPokemon: pokemonsOptions.at(0),
      gameStatus: GameStatus.Playing,
      isLoading: false,
      pokemonOptions: pokemonsOptions,
      checkAnswer: vi.fn(),
      getNextRound: vi.fn(),
    });
    const wrapper = mount(PokemonGame);
    const imageUrl =
      'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/1.svg';
    const buttons = wrapper.findAll('.capitalize.disabled\\:shadow-none.disabled\\:bg-gray-100');
    const pokemons = pokemonsOptions.map((p) => p.name);

    expect(wrapper.find('img').attributes('src')).toBe(imageUrl);
    expect(buttons.length).toBe(4);

    buttons.forEach((button) => {
      expect(pokemons).toContain(button.text());
    });
  });

  test('Should render a button for a new game', () => {
    (usePokemonGame as Mock).mockReturnValue({
      randomPokemon: pokemonsOptions.at(0),
      gameStatus: GameStatus.Won,
      isLoading: false,
      pokemonOptions: pokemonsOptions,
      checkAnswer: vi.fn(),
      getNextRound: vi.fn(),
    });
    const wrapper = mount(PokemonGame);
    // This will only pass if the button is the first button in the HTML structure.
    expect(wrapper.find('button').text()).toBe('Next round');
    // Another way using data-test-id.
    // This is not recommended because we change the HTMl structure adding an attribute and this can break our snapshots.
    expect(wrapper.find('[data-test-id="btn-new-game"]').text()).toBe('Next round');
  });

  test('Should call the function getNextRound when the button "Next round" is clicked', async () => {
    const spyNextRoundFn = vi.fn();

    (usePokemonGame as Mock).mockReturnValue({
      randomPokemon: pokemonsOptions.at(0),
      gameStatus: GameStatus.Won,
      isLoading: false,
      pokemonOptions: pokemonsOptions,
      checkAnswer: vi.fn(),
      getNextRound: spyNextRoundFn,
    });
    const wrapper = mount(PokemonGame);
    const button = wrapper.find('[data-test-id="btn-new-game"]');
    await button.trigger('click');

    expect(spyNextRoundFn).toHaveBeenCalled();
    expect(spyNextRoundFn).toHaveBeenCalledWith(4);
  });
});
