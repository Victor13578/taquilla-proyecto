
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiGet } from "../services/api";
import "./EventoDetalle.css";

function EventoDetalle({ idioma }) {
  const { slug } = useParams();

  const [evento, setEvento] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [localidadSeleccionada, setLocalidadSeleccionada] = useState(null);

  useEffect(() => {
    async function cargarEvento() {
      try {
        setCargando(true);
        setError("");

        const resultado = await apiGet(`/eventos/${slug}`);
        const eventoData = resultado.datos ?? resultado;

        setEvento(eventoData);
        setLocalidadSeleccionada(null);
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
    return (
      <main className="evento-detalle__estado">
        {idioma === "EN" ? "Loading event..." : "Cargando evento..."}
      </main>
    );
  }

  if (error || !evento) {
    return (
      <main className="evento-detalle__estado">
        <p>{error || "Evento no encontrado."}</p>
        <Link to="/">{idioma === "EN" ? "Back to home" : "Volver al inicio"}</Link>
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

  const descripcion =
    evento.descripcion || "No hay descripción disponible para este evento.";

  const localidades = evento.localidades || [];

  const localidadActual = localidades.find(
    (localidad) => localidad.id === localidadSeleccionada
  );

  const precioActual = localidadActual
    ? localidadActual.precio
    : evento.precioDesde;

  const precioFormateado =
    precioActual != null
      ? new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
          maximumFractionDigits: 0,
        }).format(precioActual)
      : "Precio por confirmar";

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
                  {evento.recinto?.direccion && (
                    <p>{evento.recinto.direccion}</p>
                  )}
                  {evento.recinto?.ciudad && (
                    <p>{evento.recinto.ciudad}</p>
                  )}
                </div>
              </div>
            </div>

            <aside className="evento-detalle__purchase">
              <span className="evento-detalle__label">
                {localidadActual
                  ? localidadActual.nombre
                  : idioma === "EN"
                    ? "Starting price"
                    : "Precio desde"}
              </span>

              <h2>{precioFormateado}</h2>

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

          {localidades.length > 0 && (
            <section className="evento-detalle__localidades">
              <h2>
                {idioma === "EN" ? "Choose your ticket" : "Elige tu localidad"}
              </h2>

              <p className="evento-detalle__localidades-description">
                {idioma === "EN"
                  ? "Select the ticket type that suits you."
                  : "Selecciona el tipo de entrada que prefieras."}
              </p>

              <div className="evento-detalle__localidades-list">
                {localidades.map((localidad) => {
                  const seleccionada =
                    localidadSeleccionada === localidad.id;

                  const agotada =
                    localidad.agotada || localidad.disponibles <= 0;

                  const precioLocalidad = new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                    maximumFractionDigits: 0,
                  }).format(localidad.precio);

                  return (
                    <button
                      key={localidad.id}
                      type="button"
                      className={`evento-detalle__localidad ${
                        seleccionada
                          ? "evento-detalle__localidad--selected"
                          : ""
                      }`}
                      onClick={() =>
                        !agotada && setLocalidadSeleccionada(localidad.id)
                      }
                      disabled={agotada}
                      aria-pressed={seleccionada}
                    >
                      <div className="evento-detalle__localidad-top">
                        <strong>{localidad.nombre}</strong>

                        {seleccionada && (
                          <span className="evento-detalle__selected-label">
                            {idioma === "EN" ? "Selected" : "Seleccionada"}
                          </span>
                        )}
                      </div>

                      <strong className="evento-detalle__localidad-price">
                        {precioLocalidad}
                      </strong>

                      <span className="evento-detalle__localidad-availability">
                        {agotada
                          ? idioma === "EN"
                            ? "Sold out"
                            : "Agotada"
                          : idioma === "EN"
                            ? `${localidad.disponibles} tickets available`
                            : `${localidad.disponibles} entradas disponibles`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </section>
      </div>
    </main>
  );
}

export default EventoDetalle;