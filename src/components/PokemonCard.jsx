import React from 'react';

const PokemonCard = ({ pokemon, onClick }) => {
  const getGifUrl = (id) => 
   `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/animated/${id}.gif`;

  const getImageUrl = id =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;



  const dressUpPayloadValue = (string) => {
    const splitStr = string.toLowerCase().split('-');
    for (let i = 0; i < splitStr.length; i++) {
      splitStr[i] = splitStr[i].charAt(0).toUpperCase() + splitStr[i].substring(1);
    }
    return splitStr.join(' ');
  };

  const getTypeContainers = (types) => {
    const typeColors = {
      normal: '#C6C6A7',     // Un beige más claro
      fighting: '#D3425F',   // Más rojizo y vivo
      flying: '#92AADE',     // Azul cielo pastel
      poison: '#B667CF',     // Violeta brillante
      ground: '#D9BF6B',     // Arena más cálida
      rock: '#C5B679',       // Beige piedra
      bug: '#A8B820',        // Verde oliva vibrante
      ghost: '#7D7DC6',      // Lavanda oscuro
      steel: '#B8B8D0',      // Azul acero suave
      fire: '#FF6B30',       // Naranja más cálido
      water: '#3C9BE8',      // Azul más profundo
      grass: '#7AC74C',      // Verde fresco y brillante
      electric: '#F8D030',   // Amarillo más vivo
      psychic: '#F85888',    // Rosa más fuerte
      ice: '#9AD6DF',        // Azul hielo
      dragon: '#6F35FC',     // Morado intenso
      dark: '#705848',       // Marrón grisáceo oscuro
      fairy: '#EE99AC',      // Rosa empolvado
      shadow: '#1B1F3A',
    };


    return (
      <div className="type-tags-container">
        {types.map((type, index) => (
          <div
            key={index}
            className="type-tag"
            style={{ background: typeColors[type] }}
          >
            {dressUpPayloadValue(type).toUpperCase()}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div onClick={onClick} className="pokemon-render-result-container">
      <img 
        className="search-pokemon-image" 
        src={getGifUrl(pokemon.id)} 
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = getImageUrl(pokemon.id)
        }}
        alt={pokemon.name}
      />
      <span className="bold font-size-12">N° {pokemon.id}</span>
      <h3 className='pokemon-name'>{dressUpPayloadValue(pokemon.name)}</h3>
      {getTypeContainers(pokemon.types)}
    </div>
  );
};

export default PokemonCard;
