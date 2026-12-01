
import Filme from "./projects/Filme";
import Pokedex from "./projects/Pokedex";
import Tarefas from "./projects/Tarefas";

function Projects() {
  return (
    <section className="projects" id="projetos">
      <h2>Meus <span>Projetos</span></h2>

      <p>Conheça alguns projetos da minha jornada.</p>

      <div className="projects-container">
        <Filme />
        <Pokedex />
        <Tarefas />
      </div>
    </section>
  );
}

export default Projects;
