import { useEffect, useState } from "react";
import PersonajeCard from "../components/PersonajeCard";

function Personajes() {
  const [personajes, setPersonajes] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error(
            "No fue posible obtener los personajes"
          );
        }

        return respuesta.json();
      })
      .then((datos) => {
        setPersonajes(datos.results);
        setCargando(false);
      })
      .catch((error) => {
        setError(error.message);
        setCargando(false);
      });
  }, []);

  const personajesFiltrados = personajes.filter((personaje) =>
    personaje.name
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  if (cargando) {
    return (
      <div className="estado-carga">
        <div className="spinner"></div>
        <p>Cargando personajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="contenedor">
        <p className="error">{error}</p>
      </div>
    );
  }

  return (
    <section className="contenedor">
      <div className="titulo-personajes">
        <h1>Personajes</h1>

        <p>
          Explora los personajes de Rick and Morty
        </p>
      </div>

      <div className="buscador">
        <input
          type="text"
          placeholder="Buscar personaje..."
          value={busqueda}
          onChange={(evento) =>
            setBusqueda(evento.target.value)
          }
        />

        <button onClick={() => setBusqueda("")}>
          Limpiar
        </button>
      </div>

      {personajesFiltrados.length === 0 ? (
        <div className="sin-resultados">
          <p>No se encontraron personajes.</p>
        </div>
      ) : (
        <div className="lista-personajes">
          {personajesFiltrados.map((personaje) => (
            <PersonajeCard
              key={personaje.id}
              personaje={personaje}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Personajes;