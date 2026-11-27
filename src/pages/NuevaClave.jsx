
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";
import "./NuevaClave.css";

function NuevaClave({ idioma }) {
  const location = useLocation();
  const navigate = useNavigate();

  const correo = location.state?.correo || "";
  const codigoDePrueba = location.state?.codigoDePrueba || null;

  const [codigo, setCodigo] = useState("");
  const [clave, setClave] = useState("");
  const [confirmarClave, setConfirmarClave] = useState("");

  const [mostrarClave, setMostrarClave] = useState(false);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const esIngles = idioma === "EN";

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMensaje("");

    if (!correo) {
      setError(
        esIngles
          ? "Recovery information is missing. Please start again."
          : "Falta la información de recuperación. Por favor, comienza nuevamente."
      );
      return;
    }

    if (!/^\d{6}$/.test(codigo)) {
      setError(
        esIngles
          ? "The code must contain 6 digits."
          : "El código debe contener 6 números."
      );
      return;
    }

    if (clave.length < 8) {
      setError(
        esIngles
          ? "The password must contain at least 8 characters."
          : "La contraseña debe tener al menos 8 caracteres."
      );
      return;
    }

    if (clave !== confirmarClave) {
      setError(
        esIngles
          ? "Passwords do not match."
          : "Las contraseñas no coinciden."
      );
      return;
    }

    setCargando(true);

    try {
      const resultado = await apiPost(
        "/recuperacion/nueva-clave",
        {
          correo,
          codigo,
          clave,
        }
      );

      console.log("Respuesta nueva contraseña:", resultado);

      if (resultado.contraseñaActualizada) {
        setMensaje(
          esIngles
            ? "Your password has been updated successfully."
            : "Tu contraseña se ha actualizado correctamente."
        );

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (err) {
      console.error("Error al cambiar contraseña:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to update your password."
            : "No fue posible actualizar tu contraseña.")
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="nueva-clave">
      <section className="nueva-clave__container">

        {/* LOGO */}
        <Link to="/" className="nueva-clave__logo">
          <span className="nueva-clave__logo-icon">▣</span>
          taquilla
        </Link>

        <div className="nueva-clave__content">

          {/* ICONO */}
          <div className="nueva-clave__icon">
            🔒
          </div>

          {/* TITULO */}
          <h1>
            {esIngles
              ? "Create a new password"
              : "Crea una nueva contraseña"}
          </h1>

          <p className="nueva-clave__subtitle">
            {esIngles
              ? "Enter the recovery code and your new password."
              : "Ingresa el código de recuperación y tu nueva contraseña."}
          </p>

          {/* CORREO */}
          {correo && (
            <p className="nueva-clave__email">
              {correo}
            </p>
          )}

          {/* CÓDIGO DE PRUEBA */}
          {codigoDePrueba && (
            <div className="nueva-clave__test-code">
              <strong>
                {esIngles
                  ? "Test recovery code:"
                  : "Código de prueba:"}
              </strong>

              <span>{codigoDePrueba}</span>

              <p>
                {esIngles
                  ? "The API does not send real emails."
                  : "La API no envía correos reales."}
              </p>
            </div>
          )}

          {/* FORMULARIO */}
          <form
            className="nueva-clave__form"
            onSubmit={handleSubmit}
          >

            {/* CÓDIGO */}
            <div className="nueva-clave__field">
              <label htmlFor="nueva-clave-codigo">
                {esIngles
                  ? "Recovery code"
                  : "Código de recuperación"}
              </label>

              <input
                id="nueva-clave-codigo"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                value={codigo}
                onChange={(event) =>
                  setCodigo(
                    event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 6)
                  )
                }
                required
              />
            </div>

            {/* NUEVA CONTRASEÑA */}
            <div className="nueva-clave__field">
              <label htmlFor="nueva-clave-password">
                {esIngles
                  ? "New password"
                  : "Nueva contraseña"}
              </label>

              <div className="nueva-clave__password-wrapper">
                <input
                  id="nueva-clave-password"
                  type={mostrarClave ? "text" : "password"}
                  value={clave}
                  onChange={(event) =>
                    setClave(event.target.value)
                  }
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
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

            {/* CONFIRMAR */}
            <div className="nueva-clave__field">
              <label htmlFor="nueva-clave-confirmar">
                {esIngles
                  ? "Confirm new password"
                  : "Confirmar nueva contraseña"}
              </label>

              <div className="nueva-clave__password-wrapper">
                <input
                  id="nueva-clave-confirmar"
                  type={
                    mostrarConfirmacion
                      ? "text"
                      : "password"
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

            {/* ERROR */}
            {error && (
              <p className="nueva-clave__error" role="alert">
                {error}
              </p>
            )}

            {/* ÉXITO */}
            {mensaje && (
              <p className="nueva-clave__success" role="status">
                {mensaje}
              </p>
            )}

            {/* BOTÓN */}
            <button
              type="submit"
              className="nueva-clave__submit"
              disabled={cargando}
            >
              {cargando
                ? esIngles
                  ? "Updating..."
                  : "Actualizando..."
                : esIngles
                  ? "Update password"
                  : "Cambiar contraseña"}
            </button>
          </form>

          {/* VOLVER */}
          <p className="nueva-clave__footer">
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

export default NuevaClave;