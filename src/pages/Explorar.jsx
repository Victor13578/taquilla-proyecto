
import { useEffect, useState } from "react";
import { apiGet } from "../services/api";
import { adaptarEvento } from "../services/eventosAdapter";
import EventCard from "../components/EventCard";
import "./Explorar.css";

function Explorar({ idioma = "ES" }) {
  const parametrosIniciales = new URLSearchParams(window.location.search);

  const [eventos, setEventos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [ciudades, setCiudades] = useState([]);

  const [busqueda, setBusqueda] = useState(
    parametrosIniciales.get("q") || ""
  );
  const [categoria, setCategoria] = useState(
    parametrosIniciales.get("categoria") || ""
  );
  const [ciudad, setCiudad] = useState(
    parametrosIniciales.get("ciudad") || ""
  );
  const [orden, setOrden] = useState(
    parametrosIniciales.get("orden") || "fecha"
  );
  const [pagina, setPagina] = useState(
    Number(parametrosIniciales.get("pagina")) || 1
  );

  const [paginacion, setPaginacion] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar categorías y ciudades
  useEffect(() => {
    async function cargarFiltros() {
      try {
        const [resultadoCategorias, resultadoCiudades] =
          await Promise.all([
            apiGet("/categorias"),
            apiGet("/ciudades"),
          ]);

        setCategorias(resultadoCategorias.datos);
        setCiudades(resultadoCiudades.datos);
      } catch (error) {
        console.error("Error al cargar filtros:", error);
      }
    }

    cargarFiltros();
  }, []);

  // Actualizar la URL con los filtros
  useEffect(() => {
    const parametros = new URLSearchParams();

    if (busqueda) parametros.set("q", busqueda);
    if (categoria) parametros.set("categoria", categoria);
    if (ciudad) parametros.set("ciudad", ciudad);
    if (orden !== "fecha") parametros.set("orden", orden);
    if (pagina > 1) parametros.set("pagina", pagina);

    const queryString = parametros.toString();

    const nuevaURL = queryString
      ? `${window.location.pathname}?${queryString}`
      : window.location.pathname;

    window.history.replaceState({}, "", nuevaURL);
  }, [busqueda, categoria, ciudad, orden, pagina]);

  // Consultar eventos
  useEffect(() => {
    async function buscarEventos() {
      try {
        setCargando(true);
        setError("");

        const parametros = new URLSearchParams();

        if (busqueda.trim()) {
          parametros.set("q", busqueda.trim());
        }

        if (categoria) {
          parametros.set("categoria", categoria);
        }

        if (ciudad) {
          parametros.set("ciudad", ciudad);
        }

        parametros.set("orden", orden);
        parametros.set("pagina", String(pagina));
        parametros.set("porPagina", "12");

        const resultado = await apiGet(
          `/eventos?${parametros.toString()}`
        );

        setEventos(resultado.datos.map(adaptarEvento));
        setPaginacion(resultado.paginacion || null);
      } catch (error) {
        console.error("Error al cargar eventos:", error);
        setError("No fue posible cargar los eventos.");
      } finally {
        setCargando(false);
      }
    }

    buscarEventos();
  }, [busqueda, categoria, ciudad, orden, pagina]);

  // Reiniciar página cuando cambian los filtros
  const cambiarFiltro = (setter, valor) => {
    setter(valor);
    setPagina(1);
  };

  return (
    <section className="explorar" id="explorar">
      <div className="explorar__header">
        <h1>
          {idioma === "EN" ? "Explore events" : "Explorar eventos"}
        </h1>

        <p>
          {idioma === "EN"
            ? "Discover events, experiences and activities."
            : "Descubre eventos, experiencias y actividades."}
        </p>
      </div>

      <div className="explorar__filtros">
        <input
          type="search"
          placeholder={
            idioma === "EN"
              ? "Search events..."
              : "Buscar eventos..."
          }
          value={busqueda}
          onChange={(e) =>
            cambiarFiltro(setBusqueda, e.target.value)
          }
        />

        <select
          value={categoria}
          onChange={(e) =>
            cambiarFiltro(setCategoria, e.target.value)
          }
        >
          <option value="">
            {idioma === "EN"
              ? "All categories"
              : "Todas las categorías"}
          </option>

          {categorias.map((item) => (
            <option key={item.id} value={item.id}>
              {item.nombre}
            </option>
          ))}
        </select>

        <select
          value={ciudad}
          onChange={(e) =>
            cambiarFiltro(setCiudad, e.target.value)
          }
        >
          <option value="">
            {idioma === "EN"
              ? "All cities"
              : "Todas las ciudades"}
          </option>

          {ciudades.map((item) => (
            <option key={item.nombre} value={item.nombre}>
              {item.nombre}
            </option>
          ))}
        </select>

        <select
          value={orden}
          onChange={(e) =>
            cambiarFiltro(setOrden, e.target.value)
          }
        >
          <option value="fecha">
            {idioma === "EN" ? "Date" : "Fecha"}
          </option>

          <option value="precio">
            {idioma === "EN" ? "Price" : "Precio"}
          </option>

          <option value="popularidad">
            {idioma === "EN" ? "Popularity" : "Popularidad"}
          </option>
        </select>
      </div>

      <div className="explorar__resultados">
        {paginacion && !cargando && !error && (
          <p>
            {paginacion.total}{" "}
            {idioma === "EN"
              ? "events found"
              : "eventos encontrados"}
          </p>
        )}
      </div>

      {cargando && (
        <p className="explorar__estado">
          {idioma === "EN"
            ? "Loading events..."
            : "Cargando eventos..."}
        </p>
      )}

      {error && (
        <p className="explorar__estado explorar__estado--error">
          {error}
        </p>
      )}

      {!cargando && !error && eventos.length === 0 && (
        <p className="explorar__estado">
          {idioma === "EN"
            ? "No events found."
            : "No encontramos eventos con estos filtros."}
        </p>
      )}

      {!cargando && !error && eventos.length > 0 && (
        <div className="explorar__grid">
          {eventos.map((evento) => (
            <EventCard
              key={evento.id}
              event={evento}
              idioma={idioma}
            />
          ))}
        </div>
      )}

      {!cargando && !error && paginacion && paginacion.paginas > 1 && (
        <div className="explorar__paginacion">
          <button
            disabled={pagina <= 1}
            onClick={() => setPagina((prev) => prev - 1)}
          >
            {idioma === "EN" ? "Previous" : "Anterior"}
          </button>

          <span>
            {pagina} / {paginacion.paginas}
          </span>

          <button
            disabled={pagina >= paginacion.paginas}
            onClick={() => setPagina((prev) => prev + 1)}
          >
            {idioma === "EN" ? "Next" : "Siguiente"}
          </button>
        </div>
      )}
    </section>
  );
}

export default Explorar;