
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";
import "./Registro.css";

function Registro({ idioma }) {
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");
  const [aceptarTerminos, setAceptarTerminos] = useState(false);

  const [mostrarClave, setMostrarClave] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    // Validar que las contraseñas coincidan
    if (clave !== confirmarClave) {
      setError(
        esIngles
          ? "Passwords do not match."
          : "Las contraseñas no coinciden."
      );
      return;
    }

    // Validar longitud de contraseña
    if (clave.length < 8) {
      setError(
        esIngles
          ? "The password must contain at least 8 characters."
          : "La contraseña debe tener al menos 8 caracteres."
      );
      return;
    }

    // Validar términos
    if (!aceptarTerminos) {
      setError(
        esIngles
          ? "You must accept the terms and conditions."
          : "Debes aceptar los términos y condiciones."
      );
      return;
    }

    setCargando(true);

    try {
      // Enviar registro a la API
      const resultado = await apiPost("/usuarios", {
        nombre,
        correo,
        clave,
      });

      console.log("Respuesta de registro:", resultado);

      // Redirigir a la verificación
      navigate("/verificar", {
        state: {
          correo,
          codigoDePrueba:
            resultado.verificacion?.codigoDePrueba,
        },
      });
    } catch (err) {
      console.error("Error al registrar:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to create your account."
            : "No fue posible crear tu cuenta.")
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="registro">
      <div className="registro__container">

        {/* PANEL IZQUIERDO */}
        <section className="registro__brand">
          <Link to="/" className="registro__logo">
            <span className="registro__logo-icon">▣</span>
            taquilla
          </Link>

          <div className="registro__brand-content">
            <h1>
              {esIngles
                ? "Your next night starts here."
                : "Tu próxima noche empieza aquí."}
            </h1>

            <ul className="registro__features">
              <li>
                <span className="registro__feature-icon">
                  ✓
                </span>
                {esIngles
                  ? "Discover concerts, shows and sports."
                  : "Descubre conciertos, shows y deportes."}
              </li>

              <li>
                <span className="registro__feature-icon">
                  ✓
                </span>
                {esIngles
                  ? "Filter by category, date and city."
                  : "Filtra por categoría, fecha y ciudad."}
              </li>

              <li>
                <span className="registro__feature-icon">
                  ✓
                </span>
                {esIngles
                  ? "Find your next unforgettable experience."
                  : "Encuentra tu próxima experiencia."}
              </li>
            </ul>
          </div>
        </section>

        {/* PANEL DERECHO */}
        <section className="registro__form-container">
          <div className="registro__form-content">

            <h2>
              {esIngles
                ? "Create account"
                : "Crear cuenta"}
            </h2>

            <p className="registro__subtitle">
              {esIngles
                ? "Sign up to discover and enjoy new experiences."
                : "Regístrate para descubrir y disfrutar nuevas experiencias."}
            </p>

            <form
              className="registro__form"
              onSubmit={handleSubmit}
            >

              {/* NOMBRE */}
              <div className="registro__field">
                <label htmlFor="registro-nombre">
                  {esIngles
                    ? "Full name"
                    : "Nombre completo"}
                </label>

                <input
                  id="registro-nombre"
                  type="text"
                  placeholder={
                    esIngles
                      ? "Enter your full name"
                      : "Ingresa tu nombre completo"
                  }
                  value={nombre}
                  onChange={(event) =>
                    setNombre(event.target.value)
                  }
                  autoComplete="name"
                  required
                />
              </div>

              {/* CORREO */}
              <div className="registro__field">
                <label htmlFor="registro-correo">
                  {esIngles
                    ? "Email address"
                    : "Correo electrónico"}
                </label>

                <input
                  id="registro-correo"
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

              {/* CONTRASEÑA */}
              <div className="registro__field">
                <label htmlFor="registro-clave">
                  {esIngles
                    ? "Password"
                    : "Contraseña"}
                </label>

                <div className="registro__password-wrapper">
                  <input
                    id="registro-clave"
                    type={mostrarClave ? "text" : "password"}
                    placeholder={
                      esIngles
                        ? "Create a password"
                        : "Crea una contraseña"
                    }
                    value={clave}
                    onChange={(event) =>
                      setClave(event.target.value)
                    }
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="registro__password-toggle"
                    onClick={() =>
                      setMostrarClave((prev) => !prev)
                    }
                  >
                    {mostrarClave
                      ? esIngles
                        ? "Hide"
                        : "Ocultar"
                      : esIngles
                        ? "Show"
                        : "Mostrar"}
                  </button>
                </div>
              </div>

              {/* CONFIRMAR CONTRASEÑA */}
              <div className="registro__field">
                <label htmlFor="registro-confirmar">
                  {esIngles
                    ? "Confirm password"
                    : "Confirmar contraseña"}
                </label>

                <div className="registro__password-wrapper">
                  <input
                    id="registro-confirmar"
                    type={
                      mostrarConfirmacion
                        ? "text"
                        : "password"
                    }
                    placeholder={
                      esIngles
                        ? "Confirm your password"
                        : "Confirma tu contraseña"
                    }
                    value={confirmarClave}
                    onChange={(event) =>
                      setConfirmarClave(event.target.value)
                    }
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="registro__password-toggle"
                    onClick={() =>
                      setMostrarConfirmacion((prev) => !prev)
                    }
                  >
                    {mostrarConfirmacion
                      ? esIngles
                        ? "Hide"
                        : "Ocultar"
                      : esIngles
                        ? "Show"
                        : "Mostrar"}
                  </button>
                </div>
              </div>

              {/* TÉRMINOS */}
              <label className="registro__terms">
                <input
                  type="checkbox"
                  checked={aceptarTerminos}
                  onChange={(event) =>
                    setAceptarTerminos(event.target.checked)
                  }
                />

                <span>
                  {esIngles
                    ? "I accept the terms and conditions."
                    : "Acepto los términos y condiciones."}
                </span>
              </label>

              {/* ERROR */}
              {error && (
                <p className="registro__error" role="alert">
                  {error}
                </p>
              )}

              {/* BOTÓN */}
              <button
                type="submit"
                className="registro__submit"
                disabled={cargando}
              >
                {cargando
                  ? esIngles
                    ? "Creating account..."
                    : "Creando cuenta..."
                  : esIngles
                    ? "Create account"
                    : "Crear cuenta"}
              </button>
            </form>

            {/* LOGIN */}
            <p className="registro__login">
              {esIngles
                ? "Already have an account?"
                : "¿Ya tienes una cuenta?"}{" "}
              <Link to="/login">
                {esIngles
                  ? "Sign in"
                  : "Iniciar sesión"}
              </Link>
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}

export default Registro;