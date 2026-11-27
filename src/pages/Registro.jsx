
import { useState } from "react";
import { Link } from "react-router-dom";
import { apiPost } from "../services/api";
import "./Registro.css";

function Registro({ idioma }) {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);

  const [mostrarClave, setMostrarClave] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMensaje("");

    if (clave !== confirmarClave) {
      setError(
        esIngles
          ? "Passwords do not match."
          : "Las contraseñas no coinciden."
      );
      return;
    }

    if (clave.length < 8) {
      setError(
        esIngles
          ? "Password must contain at least 8 characters."
          : "La contraseña debe tener al menos 8 caracteres."
      );
      return;
    }

    if (!aceptaTerminos) {
      setError(
        esIngles
          ? "You must accept the terms and conditions."
          : "Debes aceptar los términos y condiciones."
      );
      return;
    }

    setCargando(true);

    try {
      const resultado = await apiPost("/usuarios", {
        nombre,
        correo,
        clave,
      });

      console.log("Respuesta de registro:", resultado);

      setMensaje(
        esIngles
          ? "Account created successfully. Check the console to review the API response."
          : "Cuenta creada correctamente. Revisa la consola para consultar la respuesta de la API."
      );

    } catch (err) {
      console.error("Error al registrarse:", err);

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
                ? "Make every experience count."
                : "Haz que cada experiencia cuente."}
            </h1>

            <ul className="registro__features">
              <li>
                <span className="registro__feature-icon">✓</span>
                {esIngles
                  ? "Discover events you'll love."
                  : "Descubre eventos que te encantarán."}
              </li>

              <li>
                <span className="registro__feature-icon">✓</span>
                {esIngles
                  ? "Save time finding your next plan."
                  : "Encuentra fácilmente tu próximo plan."}
              </li>

              <li>
                <span className="registro__feature-icon">✓</span>
                {esIngles
                  ? "Be part of unforgettable moments."
                  : "Forma parte de momentos inolvidables."}
              </li>
            </ul>
          </div>
        </section>

        {/* PANEL DERECHO */}
        <section className="registro__form-container">
          <div className="registro__form-content">

            <h2>
              {esIngles
                ? "Create your account"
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
                  minLength={2}
                  maxLength={80}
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
                    minLength={8}
                    maxLength={72}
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

                <input
                  id="registro-confirmar"
                  type={mostrarClave ? "text" : "password"}
                  placeholder={
                    esIngles
                      ? "Repeat your password"
                      : "Repite tu contraseña"
                  }
                  value={confirmarClave}
                  onChange={(event) =>
                    setConfirmarClave(event.target.value)
                  }
                  required
                />
              </div>

              {/* TÉRMINOS */}
              <label className="registro__terms">
                <input
                  type="checkbox"
                  checked={aceptaTerminos}
                  onChange={(event) =>
                    setAceptaTerminos(event.target.checked)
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

              {/* MENSAJE DE ÉXITO */}
              {mensaje && (
                <p
                  className="registro__success"
                  role="status"
                >
                  {mensaje}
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