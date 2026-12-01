import { Gamepad2 } from "lucide-react";

function Pokedex() {
  return (
    <div className="project-card">
      <Gamepad2 size={40} />

      <h3>Pokédex</h3>

      <p>
        Aplicação para pesquisar Pokémon
        utilizando a PokeAPI.
      </p>

      <span>React + PokeAPI</span>

      <a href="https://github.com/jhonata477"
        target="_blank" rel="noreferrer">
        Ver projeto →
      </a>
    </div>
  );
}

export default Pokedex;