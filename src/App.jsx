import { useState, useEffect } from 'react';
import pokeBack from './assets/pokemon.png';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import './index.css';
import FilterByType from './components/FilterByType.jsx';
import PokemonCard from './components/PokemonCard.jsx';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Todos');
  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1025");
        const data = await res.json();

        const detailedPromises = data.results.map(async (pokemon) => {
          const res = await fetch(pokemon.url);
          const pokeData = await res.json();
          return {
            id: pokeData.id,
            name: pokeData.name,
            types: pokeData.types.map((t) => t.type.name),
          };
        });

        const detailedPokemons = await Promise.all(detailedPromises);
        setPokemons(detailedPokemons);
        setFilteredPokemons(detailedPokemons);
        setLoading(false);
      } catch (error) {
        console.error("Error al obtener Pokémon:", error);
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  // 🔍 Filtra los Pokémon cada vez que cambia el término de búsqueda
  useEffect(() => {
    const results = pokemons.filter(pokemon => {
      const matchesSearch = pokemon.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType =
        selectedType === 'Todos' ||
        pokemon.types.some(type => type.toLowerCase() === selectedType.toLowerCase());
      return matchesSearch && matchesType;
    });
    setFilteredPokemons(results);
  }, [searchTerm, pokemons, selectedType]);

  const handleSubmit = (e) => {
    e.preventDefault(); // Evita que recargue la página
  };

  if (loading) {
    return <h2 className="text-center mt-5">Cargando Pokémon...</h2>;
  }

  return (
    <>
      <header className="text-center py-4 head">
        <img
          src={pokeBack}
          alt="Pokémon"
          className="img-fluid"
          style={{ maxWidth: "300px" }}
        />
        <div className="d-flex justify-content-center align-items-center mt-4 flex-wrap">
          <form className="search-bar d-flex align-items-center me-2" onSubmit={handleSubmit}>
            <input
              type="text"
              className="form-control me-2 search-input"
              placeholder="Busca tu Pokémon..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button className="btn search-btn" type="submit">
              Search
            </button>
          </form>
          <div className="ms-2 pt-4">
            <FilterByType selectedType={selectedType} setSelectedType={setSelectedType} />
          </div>
        </div>
      </header>

      <div className="container my-5">
        <h1 className="text-center font">Pokédex</h1>
        <div className="row g-4 justify-content-center pokedex-list">
          {filteredPokemons.length > 0 ? (
            filteredPokemons.map((pokemon) => (
              <div key={pokemon.id} className="col-6 col-md-3 col-lg-2">
                <PokemonCard pokemon={pokemon} />
              </div>
            ))
          ) : (
            <p className="text-center mt-4">No se encontraron Pokémon</p>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
