const getRandomPokemon = () => {
  const id = Math.floor(Math.random() * 151) + 1;
  return fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
    .then(res => res.json());

};

getRandomPokemon().then(data => {
  console.log("Random Pokémon:", data.name);
  console.log(data);
});