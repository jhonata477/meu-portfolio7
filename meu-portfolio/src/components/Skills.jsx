
import {
  Code2,
  Palette,
  Braces,
  Atom,
  Terminal,
  GitBranch
} from "lucide-react";

function Skills() {
  const habilidades = [
    { nome: "HTML", icon: Code2 },
    { nome: "CSS", icon: Palette },
    { nome: "JavaScript", icon: Braces },
    { nome: "React", icon: Atom },
    { nome: "Python", icon: Terminal },
    { nome: "Git e GitHub", icon: GitBranch }
  ];

  return (
    <section className="skills" id="habilidades">
      <h2>Minhas <span>Habilidades</span></h2>

      <p>Conhecimentos que estou desenvolvendo na programação.</p>

      <div className="skills-container">
        {habilidades.map((habilidade, index) => {
          const Icon = habilidade.icon;

          return (
            <div className="skill-card" key={index}>
              <Icon size={35} />
              <h3>{habilidade.nome}</h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
