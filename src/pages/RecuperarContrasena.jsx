
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";
import "./RecuperarContrasena.css";

function RecuperarContrasena({ idioma }) {
  const [correo, setCorreo] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setCargando(true);

    try {
      const resultado = await apiPost("/recuperacion", {
        correo,
      });

      console.log("Respuesta de recuperación:", resultado);

      navigate("/nueva-clave", {
        state: {
          correo,
          codigoDePrueba: resultado.codigoDePrueba,
        },
      });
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
        <Link to="/" className="recuperar__logo">
          <span className="recuperar__logo-icon">▣</span>
          taquilla
        </Link>

        <div className="recuperar__content">
          <div className="recuperar__icon">↻</div>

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

            {error && (
              <p className="recuperar__error" role="alert">
                {error}
              </p>
            )}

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