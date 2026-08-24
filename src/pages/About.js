function About() {
  return (
    <section className="about">
      <div className="about-contenido">
        <span className="about-etiqueta">
          SOBRE EL PROYECTO
        </span>

        <h1>Acerca de nosotros</h1>

        <p className="about-descripcion">
          Este proyecto fue desarrollado como una aplicación
          web para consultar y explorar personajes de
          Rick and Morty utilizando una API.
        </p>

        <div className="about-info">
          <div className="about-item">
            <span>👨‍💻</span>
            <div>
              <h3>Desarrollado por</h3>
              <p>Yeicob Sanchez</p>
            </div>
          </div>

          <div className="about-item">
            <span>🎓</span>
            <div>
              <h3>Sección</h3>
              <p>11-C</p>
            </div>
          </div>

          <div className="about-item">
            <span>💻</span>
            <div>
              <h3>Tecnologías</h3>
              <p>React, JavaScript, CSS y API REST</p>
            </div>
          </div>
        </div>

        <p className="about-footer">
          Proyecto académico — Desarrollo Web
        </p>
      </div>
    </section>
  );
}

export default About;