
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
  const [cantidad, setCantidad] = useState(1);
  const [funcionSeleccionada, setFuncionSeleccionada] = useState(null);
  const [mostrarResumen, setMostrarResumen] = useState(false);

  const [eventosRelacionados, setEventosRelacionados] = useState([]);

  // Cargar evento principal
  useEffect(() => {
    async function cargarEvento() {
      try {
        setCargando(true);
        setError("");

        const resultado = await apiGet(`/eventos/${slug}`);
        const eventoData = resultado.datos ?? resultado;

        setEvento(eventoData);
        setLocalidadSeleccionada(null);
        setCantidad(1);
        setFuncionSeleccionada(null);
        setMostrarResumen(false);
      } catch (err) {
        console.error("Error al cargar el evento:", err);
        setError("No fue posible cargar la información del evento.");
      } finally {
        setCargando(false);
      }
    }

    cargarEvento();
  }, [slug]);

  // Cargar eventos relacionados
  useEffect(() => {
    async function cargarRelacionados() {
      try {
        const resultado = await apiGet(`/eventos/${slug}/relacionados`);
        const datos = resultado.datos ?? resultado;

        const lista = Array.isArray(datos)
          ? datos
          : datos.eventos ?? [];

        setEventosRelacionados(lista);
      } catch (err) {
        console.error("Error al cargar eventos relacionados:", err);
        setEventosRelacionados([]);
      }
    }

    cargarRelacionados();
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
        <Link to="/">
          {idioma === "EN" ? "Back to home" : "Volver al inicio"}
        </Link>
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
  const funciones = evento.funciones || [];

  const funcionActual = funciones.find(
    (funcion) => funcion.id === funcionSeleccionada
  );

  const localidadActual = localidades.find(
    (localidad) => localidad.id === localidadSeleccionada
  );

  const precioActual = localidadActual
    ? localidadActual.precio
    : evento.precioDesde;

  const subtotal = localidadActual
    ? precioActual * cantidad
    : precioActual;

  const precioFormateado =
    precioActual != null
      ? new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
          maximumFractionDigits: 0,
        }).format(precioActual)
      : "Precio por confirmar";

  const subtotalFormateado =
    subtotal != null
      ? new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
          maximumFractionDigits: 0,
        }).format(subtotal)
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

              {localidadActual && (
                <div className="evento-detalle__quantity">
                  <span className="evento-detalle__label">
                    {idioma === "EN" ? "Quantity" : "Cantidad"}
                  </span>

                  <div className="evento-detalle__quantity-controls">
                    <button
                      type="button"
                      onClick={() =>
                        setCantidad((prev) => Math.max(1, prev - 1))
                      }
                      disabled={cantidad <= 1}
                      aria-label={
                        idioma === "EN"
                          ? "Decrease quantity"
                          : "Disminuir cantidad"
                      }
                    >
                      −
                    </button>

                    <span aria-live="polite">{cantidad}</span>

                    <button
                      type="button"
                      onClick={() =>
                        setCantidad((prev) =>
                          Math.min(localidadActual.disponibles, prev + 1)
                        )
                      }
                      disabled={cantidad >= localidadActual.disponibles}
                      aria-label={
                        idioma === "EN"
                          ? "Increase quantity"
                          : "Aumentar cantidad"
                      }
                    >
                      +
                    </button>
                  </div>

                  <p className="evento-detalle__quantity-note">
                    {idioma === "EN"
                      ? `Maximum ${localidadActual.disponibles} tickets`
                      : `Máximo ${localidadActual.disponibles} entradas`}
                  </p>
                </div>
              )}

              {localidadActual && (
                <div className="evento-detalle__subtotal">
                  <span>Subtotal</span>
                  <strong>{subtotalFormateado}</strong>
                </div>
              )}

              <button
                className="evento-detalle__button"
                type="button"
                disabled={
                  !localidadActual ||
                  (funciones.length > 0 && !funcionSeleccionada)
                }
                onClick={() => setMostrarResumen(true)}
              >
                {idioma === "EN" ? "Review purchase" : "Revisar compra"}
              </button>

              <p className="evento-detalle__purchase-note">
                {idioma === "EN"
                  ? "Ticket purchasing will be available soon."
                  : "La compra de entradas estará disponible próximamente."}
              </p>
            </aside>
          </div>

          {/* FUNCIONES */}
          {funciones.length > 0 && (
            <section className="evento-detalle__funciones">
              <h2>
                {idioma === "EN"
                  ? "Choose a date and time"
                  : "Elige tu función"}
              </h2>

              <p className="evento-detalle__funciones-description">
                {idioma === "EN"
                  ? "Select the date and time you want to attend."
                  : "Selecciona la fecha y horario al que deseas asistir."}
              </p>

              <div className="evento-detalle__funciones-list">
                {funciones.map((funcion) => {
                  const seleccionada =
                    funcionSeleccionada === funcion.id;

                  const agotada =
                    funcion.agotada || funcion.disponibles <= 0;

                  const fechaFuncion = new Date(
                    funcion.fecha
                  ).toLocaleString("es-CO", {
                    dateStyle: "long",
                    timeStyle: "short",
                    timeZone: "America/Bogota",
                  });

                  return (
                    <button
                      key={funcion.id}
                      type="button"
                      className={`evento-detalle__funcion ${
                        seleccionada
                          ? "evento-detalle__funcion--selected"
                          : ""
                      }`}
                      disabled={agotada}
                      onClick={() => {
                        if (!agotada) {
                          setFuncionSeleccionada(funcion.id);
                          setLocalidadSeleccionada(null);
                          setCantidad(1);
                        }
                      }}
                      aria-pressed={seleccionada}
                    >
                      <strong>{fechaFuncion}</strong>

                      <span>
                        {agotada
                          ? idioma === "EN"
                            ? "Sold out"
                            : "Agotada"
                          : idioma === "EN"
                            ? `${funcion.disponibles} tickets available`
                            : `${funcion.disponibles} entradas disponibles`}
                      </span>

                      {seleccionada && (
                        <span className="evento-detalle__funcion-selected-label">
                          {idioma === "EN"
                            ? "Selected"
                            : "Seleccionada"}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* LOCALIDADES */}
          {localidades.length > 0 && (
            <section className="evento-detalle__localidades">
              <h2>
                {idioma === "EN"
                  ? "Choose your ticket"
                  : "Elige tu localidad"}
              </h2>

              {funciones.length > 0 && !funcionSeleccionada && (
                <p className="evento-detalle__selection-warning">
                  {idioma === "EN"
                    ? "Please select a date and time first."
                    : "Primero debes seleccionar una función para elegir tu localidad."}
                </p>
              )}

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

                  const precioLocalidad = new Intl.NumberFormat(
                    "es-CO",
                    {
                      style: "currency",
                      currency: "COP",
                      maximumFractionDigits: 0,
                    }
                  ).format(localidad.precio);

                  return (
                    <button
                      key={localidad.id}
                      type="button"
                      className={`evento-detalle__localidad ${
                        seleccionada
                          ? "evento-detalle__localidad--selected"
                          : ""
                      }`}
                      onClick={() => {
                        if (
                          !agotada &&
                          (funciones.length === 0 ||
                            funcionSeleccionada)
                        ) {
                          setLocalidadSeleccionada(localidad.id);
                          setCantidad(1);
                        }
                      }}
                      disabled={
                        agotada ||
                        (funciones.length > 0 &&
                          !funcionSeleccionada)
                      }
                      aria-pressed={seleccionada}
                    >
                      <div className="evento-detalle__localidad-top">
                        <strong>{localidad.nombre}</strong>

                        {seleccionada && (
                          <span className="evento-detalle__selected-label">
                            {idioma === "EN"
                              ? "Selected"
                              : "Seleccionada"}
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

          {/* EVENTOS RELACIONADOS */}
          {eventosRelacionados.length > 0 && (
            <section className="evento-detalle__relacionados">
              <h2>
                {idioma === "EN"
                  ? "You may also like"
                  : "También te puede interesar"}
              </h2>

              <div className="evento-detalle__relacionados-list">
                {eventosRelacionados.map((eventoRelacionado) => (
                  <Link
                    key={eventoRelacionado.id}
                    to={`/evento/${eventoRelacionado.slug}`}
                    className="evento-detalle__relacionado"
                  >
                    <div className="evento-detalle__relacionado-image">
                      {eventoRelacionado.imagen ? (
                        <img
                          src={eventoRelacionado.imagen}
                          alt={eventoRelacionado.titulo}
                        />
                      ) : (
                        <div className="evento-detalle__relacionado-placeholder">
                          {idioma === "EN"
                            ? "Event"
                            : "Evento"}
                        </div>
                      )}
                    </div>

                    <div className="evento-detalle__relacionado-info">
                      <span>
                        {eventoRelacionado.categoria || "Evento"}
                      </span>

                      <h3>{eventoRelacionado.titulo}</h3>

                      {eventoRelacionado.fecha && (
                        <p>
                          {new Date(
                            eventoRelacionado.fecha
                          ).toLocaleDateString("es-CO", {
                            dateStyle: "medium",
                            timeZone: "America/Bogota",
                          })}
                        </p>
                      )}

                      <strong>
                        {idioma === "EN"
                          ? "View event →"
                          : "Ver evento →"}
                      </strong>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </section>
      </div>

      {/* MODAL RESUMEN */}
      {mostrarResumen && (
        <div
          className="evento-detalle__modal-overlay"
          onClick={() => setMostrarResumen(false)}
        >
          <section
            className="evento-detalle__modal"
            onClick={(event) => event.stopPropagation()}
            aria-labelledby="resumen-titulo"
          >
            <button
              type="button"
              className="evento-detalle__modal-close"
              onClick={() => setMostrarResumen(false)}
              aria-label={idioma === "EN" ? "Close" : "Cerrar"}
            >
              ×
            </button>

            <h2 id="resumen-titulo">
              {idioma === "EN"
                ? "Purchase summary"
                : "Resumen de compra"}
            </h2>

            <p className="evento-detalle__modal-description">
              {idioma === "EN"
                ? "Review your selection before continuing."
                : "Revisa tu selección antes de continuar."}
            </p>

            <div className="evento-detalle__summary">
              <div className="evento-detalle__summary-item">
                <span>{idioma === "EN" ? "Event" : "Evento"}</span>
                <strong>{titulo}</strong>
              </div>

              {funcionActual && (
                <div className="evento-detalle__summary-item">
                  <span>
                    {idioma === "EN"
                      ? "Date and time"
                      : "Fecha y hora"}
                  </span>

                  <strong>
                    {new Date(funcionActual.fecha).toLocaleString(
                      "es-CO",
                      {
                        dateStyle: "long",
                        timeStyle: "short",
                        timeZone: "America/Bogota",
                      }
                    )}
                  </strong>
                </div>
              )}

              <div className="evento-detalle__summary-item">
                <span>{idioma === "EN" ? "Location" : "Recinto"}</span>
                <strong>{recinto}</strong>
              </div>

              <div className="evento-detalle__summary-item">
                <span>
                  {idioma === "EN" ? "Ticket type" : "Localidad"}
                </span>
                <strong>{localidadActual?.nombre}</strong>
              </div>

              <div className="evento-detalle__summary-item">
                <span>{idioma === "EN" ? "Quantity" : "Cantidad"}</span>
                <strong>{cantidad}</strong>
              </div>

              <div className="evento-detalle__summary-item">
                <span>
                  {idioma === "EN"
                    ? "Unit price"
                    : "Precio unitario"}
                </span>
                <strong>{precioFormateado}</strong>
              </div>

              <div className="evento-detalle__summary-total">
                <span>Total</span>
                <strong>{subtotalFormateado}</strong>
              </div>
            </div>

            <button
              className="evento-detalle__summary-continue"
              type="button"
              onClick={() => setMostrarResumen(false)}
            >
              {idioma === "EN" ? "Continue" : "Continuar"}
            </button>

            <p className="evento-detalle__summary-note">
              {idioma === "EN"
                ? "This is a preview. No tickets have been reserved or purchased."
                : "Esta es una vista previa. Aún no se han reservado ni comprado entradas."}
            </p>
          </section>
        </div>
      )}
    </main>
  );
}

export default EventoDetalle;