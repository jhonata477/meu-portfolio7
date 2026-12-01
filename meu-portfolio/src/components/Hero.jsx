
function Hero() {
  return (
    <section className="hero" id="inicio">

      <div className="hero-content">
        <p className="welcome">OLÁ, SEJA BEM-VINDO!</p>

        <h1>
          Eu sou <span>Jonata Madeira</span>
        </h1>

        <h2>Estudante de Análise e Desenvolvimento de Sistemas</h2>

        <p className="description">
          Estou iniciando minha jornada na programação,
          aprendendo novas tecnologias e desenvolvendo
          projetos para evoluir na área de tecnologia.
        </p>

        <div className="hero-buttons">
          <a href="#projetos" className="btn-primary">
            Meus projetos
          </a>

          <a
            href="https://github.com/jhonata477"
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            Meu GitHub
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="image-placeholder">
          Sua foto aqui
        </div>
      </div>

    </section>
  );
}

export default Hero;
