import { mount } from '@vue/test-utils';
import PokemonPicture from '@pokemon/components/PokemonPicture.vue';

describe('<PokemonPicture />', () => {
  const pokemonId = 25;
  const imgSrc = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/${pokemonId}.svg`;

  test('should render the hidden image when showPokemon prop is false', () => {
    const wrapper = mount(PokemonPicture, {
      props: {
        pokemonId: pokemonId,
        showPokemon: false,
      },
    });
    const image = wrapper.find('img');
    // Option 1: testing by attributes
    expect(image.attributes('src')).toBe(imgSrc);
    expect(image.attributes('class')).contain('brightness-0');
  });

  test('should render the image when showPokemon prop is true', () => {
    const wrapper = mount(PokemonPicture, {
      props: {
        pokemonId: pokemonId,
        showPokemon: true,
      },
    });
    const image = wrapper.find('img');
    const attributes = image.attributes();
    // Option 1: testing by object
    expect(attributes).toEqual(
      expect.objectContaining({
        src: imgSrc,
        alt: 'pokemon-image',
        class: 'fade-in h-[200px]',
      }),
    );
  });
});
