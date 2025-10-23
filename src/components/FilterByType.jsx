import React from "react";

const FilterByType = ({ selectedType, setSelectedType }) => {
  const pokemonTypes = [
    "Todos", "Normal", "Fighting", "Flying", "Poison", "Ground", "Rock",
    "Bug", "Ghost", "Steel", "Fire", "Water", "Grass", "Electric",
    "Psychic", "Ice", "Dragon", "Dark", "Fairy"
  ];

  const typeColors = {
    normal: "#C6C6A7",
    fighting: "#D3425F",
    flying: "#92AADE",
    poison: "#B667CF",
    ground: "#D9BF6B",
    rock: "#C5B679",
    bug: "#A8B820",
    ghost: "#7D7DC6",
    steel: "#B8B8D0",
    fire: "#FF6B30",
    water: "#3C9BE8",
    grass: "#7AC74C",
    electric: "#F8D030",
    psychic: "#F85888",
    ice: "#9AD6DF",
    dragon: "#6F35FC",
    dark: "#705848",
    fairy: "#EE99AC",
  };

  return (
    <div className="d-flex justify-content-center mb-4">
      <div className="dropdown">
        <button
          className="btn btn-primary dropdown-toggle"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {selectedType === "Todos" ? "Filtrar por tipo" : selectedType}
        </button>

        <ul className="dropdown-menu">
          {pokemonTypes.map((type) => (
            <li key={type}>
              <button
                className="dropdown-item text-capitalize d-flex align-items-center"
                onClick={() => setSelectedType(type)}
              >
                {type !== "Todos" && (
                  <span
                    className="me-2"
                    style={{
                      width: "15px",
                      height: "15px",
                      borderRadius: "50%",
                      backgroundColor: typeColors[type.toLowerCase()] || "#ccc",
                      display: "inline-block",
                    }}
                  ></span>
                )}
                {type}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FilterByType;
