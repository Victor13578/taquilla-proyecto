
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { apiPost } from "../services/api";
import "./Verificacion.css";

function Verificacion({ idioma }) {
  const [codigo, setCodigo] = useState("");
  const [codigoDePrueba, setCodigoDePrueba] = useState(
    null
  );
  const [cargando, setCargando] = useState(false);
  const [reenviando, setReenviando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const correo = location.state?.correo || "";

  const esIngles = idioma === "EN";

  // VERIFICAR CÓDIGO
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setMensaje("");

    if (!/^\d{6}$/.test(codigo)) {
      setError(
        esIngles
          ? "The code must contain 6 digits."
          : "El código debe contener 6 números."
      );
      return;
    }

    if (!correo) {
      setError(
        esIngles
          ? "Email information is missing. Please register again."
          : "Falta la información del correo. Por favor, vuelve a registrarte."
      );
      return;
    }

    setCargando(true);

    try {
      const resultado = await apiPost("/verificacion", {
        correo,
        codigo,
      });

      console.log("Respuesta de verificación:", resultado);

      if (resultado.correoVerificado) {
        setMensaje(
          esIngles
            ? "Your email has been verified successfully."
            : "Tu correo ha sido verificado correctamente."
        );

        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    } catch (err) {
      console.error("Error de verificación:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to verify your account."
            : "No fue posible verificar tu cuenta.")
      );
    } finally {
      setCargando(false);
    }
  };

  // REENVIAR CÓDIGO
  const handleReenviar = async () => {
    setError("");
    setMensaje("");

    if (!correo) {
      setError(
        esIngles
          ? "Email information is missing."
          : "No se encontró el correo electrónico."
      );
      return;
    }

    setReenviando(true);

    try {
      const resultado = await apiPost(
        "/verificacion/reenviar",
        { correo }
      );

      console.log("Respuesta de reenvío:", resultado);

      setCodigoDePrueba(
        resultado.codigoDePrueba || null
      );

      setCodigo("");

      setMensaje(
        esIngles
          ? "A new verification code has been generated."
          : "Se ha generado un nuevo código de verificación."
      );
    } catch (err) {
      console.error("Error al reenviar código:", err);

      setError(
        err.message ||
          (esIngles
            ? "Unable to resend the verification code."
            : "No fue posible reenviar el código.")
      );
    } finally {
      setReenviando(false);
    }
  };

  return (
    <main className="verificacion">
      <section className="verificacion__container">

        {/* LOGO */}
        <Link to="/" className="verificacion__logo">
          <span className="verificacion__logo-icon">▣</span>
          taquilla
        </Link>

        <div className="verificacion__content">

          {/* ICONO */}
          <div className="verificacion__icon">
            ✉
          </div>

          {/* TÍTULO */}
          <h1>
            {esIngles
              ? "Verify your account"
              : "Verifica tu cuenta"}
          </h1>

          <p className="verificacion__subtitle">
            {esIngles
              ? "Enter the 6-digit code to confirm your account."
              : "Ingresa el código de 6 números para confirmar tu cuenta."}
          </p>

          {/* CORREO */}
          {correo && (
            <p className="verificacion__email">
              {esIngles ? "Email:" : "Correo:"}{" "}
              <strong>{correo}</strong>
            </p>
          )}

          {/* CÓDIGO DE PRUEBA */}
          {codigoDePrueba && (
            <div className="verificacion__test-code">
              <strong>
                {esIngles
                  ? "Test verification code:"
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
            className="verificacion__form"
            onSubmit={handleSubmit}
          >
            <label htmlFor="verificacion-codigo">
              {esIngles
                ? "Verification code"
                : "Código de verificación"}
            </label>

            <input
              id="verificacion-codigo"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={codigo}
              onChange={(event) =>
                setCodigo(
                  event.target.value
                    .replace(/\D/g, "")
                    .slice(0, 6)
                )
              }
              placeholder="000000"
              required
            />

            {/* ERROR */}
            {error && (
              <p className="verificacion__error" role="alert">
                {error}
              </p>
            )}

            {/* ÉXITO */}
            {mensaje && (
              <p className="verificacion__success" role="status">
                {mensaje}
              </p>
            )}

            {/* VERIFICAR */}
            <button
              type="submit"
              className="verificacion__submit"
              disabled={cargando}
            >
              {cargando
                ? esIngles
                  ? "Verifying..."
                  : "Verificando..."
                : esIngles
                  ? "Verify account"
                  : "Verificar cuenta"}
            </button>
          </form>

          {/* REENVIAR */}
          <button
            type="button"
            className="verificacion__resend"
            onClick={handleReenviar}
            disabled={reenviando || cargando}
          >
            {reenviando
              ? esIngles
                ? "Resending code..."
                : "Reenviando código..."
              : esIngles
                ? "Resend verification code"
                : "Reenviar código de verificación"}
          </button>

          {/* LOGIN */}
          <p className="verificacion__footer">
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
    </main>
  );
}

export default Verificacion;