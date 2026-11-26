import "./EventoDetalle.css";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiGet } from "../services/api";
import "./EventoDetalle.css";

function EventoDetalle({ idioma }) {
  const { slug } = useParams();

  const [evento, setEvento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function cargarEvento() {
      try {
        setCargando(true);
        setError("");

        const resultado = await apiGet(`/eventos/${slug}`);

        setEvento(resultado.datos);
      } catch (err) {
        console.error("Error al cargar el evento:", err);
        setError("No fue posible cargar la información del evento.");
      } finally {
        setCargando(false);
      }
    }

    cargarEvento();
  }, [slug]);

  if (cargando) {
    return <main className="evento-detalle__estado">Cargando evento...</main>;
  }

  if (error || !evento) {
    return (
      <main className="evento-detalle__estado">
        <p>{error || "Evento no encontrado."}</p>
        <Link to="/">Volver al inicio</Link>
      </main>
    );
  }

  const titulo = evento.titulo || "Evento";
  const fecha = evento.fecha
    ? new Date(evento.fecha).toLocaleString("es-CO", {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: "America/Bogota",
      })
    : "Fecha por confirmar";

  const recinto = evento.recinto?.nombre || "Lugar por confirmar";

  const precio = evento.precioDesde != null
    ? new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        maximumFractionDigits: 0,
      }).format(evento.precioDesde)
    : "Precio por confirmar";

  const descripcion =
    evento.descripcion || "No hay descripción disponible para este evento.";

  return (
    <main className="evento-detalle">
      <div className="evento-detalle__container">
        <Link to="/" className="evento-detalle__back">
          {idioma === "EN" ? "← Back to home" : "← Volver al inicio"}
        </Link>

        <section className="evento-detalle__content">
          <div className="evento-detalle__banner">
            <span className="evento-detalle__banner-label">
              {evento.categoria || "Evento"}
            </span>
          </div>

          <div className="evento-detalle__information">
            <div className="evento-detalle__main">
              <h1>{titulo}</h1>

              <p className="evento-detalle__description">
                {descripcion}
              </p>

              <div className="evento-detalle__details">
                <div className="evento-detalle__item">
                  <span className="evento-detalle__label">
                    {idioma === "EN" ? "Date" : "Fecha"}
                  </span>
                  <p>{fecha}</p>
                </div>

                <div className="evento-detalle__item">
                  <span className="evento-detalle__label">
                    {idioma === "EN" ? "Location" : "Lugar"}
                  </span>
                  <p>{recinto}</p>
                </div>
              </div>
            </div>

            <aside className="evento-detalle__purchase">
              <span className="evento-detalle__label">
                {idioma === "EN" ? "Starting price" : "Precio desde"}
              </span>

              <h2>{precio}</h2>

              <button
                className="evento-detalle__button"
                type="button"
                disabled
              >
                {idioma === "EN" ? "Buy tickets" : "Comprar entradas"}
              </button>

              <p className="evento-detalle__purchase-note">
                {idioma === "EN"
                  ? "Ticket purchasing will be available soon."
                  : "La compra de entradas estará disponible próximamente."}
              </p>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
}

export default EventoDetalle;