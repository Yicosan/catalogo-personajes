import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="inicio">
      <h1>Catálogo de Personajes</h1>

      <p>
        Explora personajes de Rick and Morty utilizando nuestra API.
      </p>

      <Link className="boton" to="/personajes">
        Ver personajes
      </Link>
    </section>
  );
}

export default Home;