import { Clapperboard } from "lucide-react";

function Filme() {
  return (
    <div className="project-card">
      <Clapperboard size={40} />

      <h3>Aplicação de Filmes</h3>

      <p>
        Aplicação desenvolvida em React
        para consultar e visualizar filmes.
      </p>

      <span>React + API</span>

      <a href="https://github.com/jhonata477"
        target="_blank" rel="noreferrer">
        Ver projeto →
      </a>
    </div>
  );
}

export default Filme;