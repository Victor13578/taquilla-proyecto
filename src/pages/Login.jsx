
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";
import "./Login.css";

function Login({ idioma }) {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mostrarContrasena, setMostrarContrasena] = useState(false);
  const [mantenerSesion, setMantenerSesion] = useState(true);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setCargando(true);

    try {
      const resultado = await apiPost("/sesion", {
        correo,
        clave: contrasena,
      });

      console.log("Respuesta de login:", resultado);

      // Elegir dónde guardar la sesión
      const almacenamiento = mantenerSesion
        ? localStorage
        : sessionStorage;

      // Guardar token
      almacenamiento.setItem("token", resultado.token);

      // Guardar información del usuario
      almacenamiento.setItem(
        "usuario",
        JSON.stringify(resultado.usuario)
      );

      // Redirigir a Inicio
      navigate("/");
    } catch (err) {
      console.error("Error al iniciar sesión:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to sign in."
            : "No fue posible iniciar sesión.")
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="login">
      <div className="login__container">

        {/* PANEL IZQUIERDO */}
        <section className="login__brand">
          <Link to="/" className="login__logo">
            <span className="login__logo-icon">▣</span>
            taquilla
          </Link>

          <div className="login__brand-content">
            <h1>
              {esIngles
                ? "Your next night starts here."
                : "Tu próxima noche empieza aquí."}
            </h1>

            <ul className="login__features">
              <li>
                <span className="login__feature-icon">✓</span>
                {esIngles
                  ? "Discover concerts, shows and sports."
                  : "Descubre conciertos, shows y deportes."}
              </li>

              <li>
                <span className="login__feature-icon">✓</span>
                {esIngles
                  ? "Filter by category, date and city."
                  : "Filtra por categoría, fecha y ciudad."}
              </li>

              <li>
                <span className="login__feature-icon">✓</span>
                {esIngles
                  ? "Find your next unforgettable experience."
                  : "Encuentra tu próxima experiencia."}
              </li>
            </ul>
          </div>
        </section>

        {/* PANEL DERECHO */}
        <section className="login__form-container">
          <div className="login__form-content">

            <h2>
              {esIngles
                ? "Sign in to your account"
                : "Ingresa a tu cuenta"}
            </h2>

            <p className="login__subtitle">
              {esIngles
                ? "Enter your email and password to access your account."
                : "Ingresa tu correo y contraseña para entrar a tu cuenta."}
            </p>

            <form onSubmit={handleSubmit} className="login__form">

              {/* CORREO */}
              <div className="login__field">
                <label htmlFor="login-correo">
                  {esIngles
                    ? "Email address"
                    : "Correo electrónico"}
                </label>

                <input
                  id="login-correo"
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
                  required
                />
              </div>

              {/* CONTRASEÑA */}
              <div className="login__field">
                <label htmlFor="login-contrasena">
                  {esIngles ? "Password" : "Contraseña"}
                </label>

                <div className="login__password-wrapper">
                  <input
                    id="login-contrasena"
                    type={
                      mostrarContrasena
                        ? "text"
                        : "password"
                    }
                    placeholder={
                      esIngles
                        ? "Enter your password"
                        : "Ingresa tu contraseña"
                    }
                    value={contrasena}
                    onChange={(event) =>
                      setContrasena(event.target.value)
                    }
                    required
                  />

                  <button
                    type="button"
                    className="login__password-toggle"
                    onClick={() =>
                      setMostrarContrasena((prev) => !prev)
                    }
                    aria-label={
                      esIngles
                        ? "Toggle password visibility"
                        : "Mostrar u ocultar contraseña"
                    }
                  >
                    {mostrarContrasena
                      ? esIngles
                        ? "Hide"
                        : "Ocultar"
                      : esIngles
                        ? "Show"
                        : "Mostrar"}
                  </button>
                </div>
              </div>

              {/* OPCIONES */}
              <div className="login__options">
                <label className="login__remember">
                  <input
                    type="checkbox"
                    checked={mantenerSesion}
                    onChange={(event) =>
                      setMantenerSesion(event.target.checked)
                    }
                  />

                  <span>
                    {esIngles
                      ? "Remember me"
                      : "Mantener sesión iniciada"}
                  </span>
                </label>

                <Link to="/recuperar-contrasena">
                  {esIngles
                    ? "Forgot password?"
                    : "¿Olvidaste tu contraseña?"}
                </Link>
              </div>

              {/* ERROR */}
              {error && (
                <p className="login__error" role="alert">
                  {error}
                </p>
              )}

              {/* BOTÓN */}
              <button
                type="submit"
                className="login__submit"
                disabled={cargando}
              >
                {cargando
                  ? esIngles
                    ? "Signing in..."
                    : "Ingresando..."
                  : esIngles
                    ? "Sign in"
                    : "Ingresar"}
              </button>

            </form>

            {/* REGISTRO */}
            <p className="login__register">
              {esIngles
                ? "Don't have an account?"
                : "¿No tienes una cuenta?"}{" "}
              <Link to="/registro">
                {esIngles
                  ? "Create account"
                  : "Crear cuenta"}
              </Link>
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;