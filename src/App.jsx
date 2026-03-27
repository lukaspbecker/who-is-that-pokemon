import { useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState(null);
  const [lastId, setLastId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);

  const getRandomPokemon = () => {
    let id = Math.floor(Math.random() * 151) + 1;

    while (id === lastId) {
      id = Math.floor(Math.random() * 151) + 1;
    }

    setLoading(true);
    setImageLoading(true);

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        console.log("Pokemon:", data.name);
        console.log("Image:", data.sprites.front_default);
        setPokemon(data);
        setLastId(id);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setLoading(false);
        setImageLoading(false);
      });
  };

  return (
    <div className="app">
      <h1>Who Is That Pokémon?</h1>

      <button onClick={getRandomPokemon} disabled={loading}>
        {loading ? "Loading..." : "Get Random Pokémon"}
      </button>

      {pokemon && (
        <div className="pokemon-card">
          {imageLoading && <p>Loading image...</p>}

          <img
            key={pokemon.id}
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            onLoad={() => {
              setLoading(false);
              setImageLoading(false);
            }}
            onError={() => {
              console.error("Image failed to load");
              setLoading(false);
              setImageLoading(false);
            }}
          />

          <p>{pokemon.name}</p>
        </div>
      )}
    </div>
  );
}

export default App;