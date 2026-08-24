import { Link } from "react-router-dom";

function Navbar({ modoOscuro, setModoOscuro }) {
  return (
    <nav className="navbar">
      <div className="navbar-contenido">
        <Link className="navbar-logo" to="/">
          🧪 Catálogo Rick & Morty
        </Link>

        <div className="navbar-enlaces">
          <Link to="/">Inicio</Link>

          <Link to="/personajes">
            Personajes
          </Link>

          <Link to="/about">
            Acerca de
          </Link>

          <button
            className="boton-tema"
            onClick={() => setModoOscuro(!modoOscuro)}
          >
            {modoOscuro ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;