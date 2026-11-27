
import { useState } from "react";
import { Link } from "react-router-dom";
import { apiPost } from "../services/api";
import "./RecuperarContrasena.css";

function RecuperarContrasena({ idioma }) {
  const [correo, setCorreo] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMensaje("");
    setCargando(true);

    try {
      const resultado = await apiPost("/recuperacion", {
        correo,
      });

      console.log("Respuesta de recuperación:", resultado);

      // Por ahora revisamos la respuesta de la API.
      // Después conectaremos la pantalla para introducir el código.

      setMensaje(
        esIngles
          ? "The recovery request was successful."
          : "La solicitud de recuperación se realizó correctamente."
      );
    } catch (err) {
      console.error("Error de recuperación:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to request password recovery."
            : "No fue posible solicitar la recuperación.")
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="recuperar">
      <section className="recuperar__container">

        {/* LOGO */}
        <Link to="/" className="recuperar__logo">
          <span className="recuperar__logo-icon">▣</span>
          taquilla
        </Link>

        <div className="recuperar__content">

          {/* ICONO */}
          <div className="recuperar__icon">
            ↻
          </div>

          {/* TITULO */}
          <h1>
            {esIngles
              ? "Forgot your password?"
              : "¿Olvidaste tu contraseña?"}
          </h1>

          <p className="recuperar__subtitle">
            {esIngles
              ? "Enter your email address to begin recovering your account."
              : "Ingresa tu correo electrónico para comenzar a recuperar tu cuenta."}
          </p>

          {/* FORMULARIO */}
          <form
            className="recuperar__form"
            onSubmit={handleSubmit}
          >
            <div className="recuperar__field">
              <label htmlFor="recuperar-correo">
                {esIngles
                  ? "Email address"
                  : "Correo electrónico"}
              </label>

              <input
                id="recuperar-correo"
                type="email"
                placeholder={
                  esIngles
                    ? "Enter your email"
                    : "Ingresa tu correo"
                }
                value={correo}
                onChange={(event) =>
                  setCorreo(event.target.value)
                }
                autoComplete="email"
                required
              />
            </div>

            {/* ERROR */}
            {error && (
              <p className="recuperar__error" role="alert">
                {error}
              </p>
            )}

            {/* ÉXITO */}
            {mensaje && (
              <p className="recuperar__success" role="status">
                {mensaje}
              </p>
            )}

            {/* BOTÓN */}
            <button
              type="submit"
              className="recuperar__submit"
              disabled={cargando}
            >
              {cargando
                ? esIngles
                  ? "Sending..."
                  : "Enviando..."
                : esIngles
                  ? "Continue"
                  : "Continuar"}
            </button>
          </form>

          {/* VOLVER */}
          <p className="recuperar__footer">
            <Link to="/login">
              {esIngles
                ? "Back to sign in"
                : "Volver a iniciar sesión"}
            </Link>
          </p>

        </div>
      </section>
    </main>
  );
}

export default RecuperarContrasena;