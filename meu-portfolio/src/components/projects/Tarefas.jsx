import { ClipboardList } from "lucide-react";

function Tarefas() {
  return (
    <div className="project-card">
      <ClipboardList size={40} />

      <h3>Gerenciador de Tarefas</h3>

      <p>
        Aplicação para adicionar,
        visualizar e organizar tarefas.
      </p>

      <span>React</span>

      <a href="https://github.com/jhonata477"
        target="_blank" rel="noreferrer">
        Ver projeto →
      </a>
    </div>
  );
}

export default Tarefas;