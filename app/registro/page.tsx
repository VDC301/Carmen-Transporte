import Link from "next/link";
import { signUpCustomer } from "@/app/actions/auth";

const errors: Record<string, string> = {
  datos: "Completa los datos. La contraseña debe tener al menos 8 caracteres.",
  registro: "No pudimos crear la cuenta. Es posible que ese correo ya esté registrado."
};

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string; mensaje?: string }> }) {
  const { error, mensaje } = await searchParams;
  return <main className="auth-shell">
    <section className="auth-card">
      <Link className="auth-back" href="/">← Volver al inicio</Link>
      <div className="eyebrow">Carmen Transporte · Registro</div>
      <h1 className="auth-title">Crea tu cuenta.</h1>
      <p className="auth-copy">Una cuenta para solicitar transporte de pasajeros y enviar encomiendas.</p>
      {error && <p className="form-message error" role="alert">{errors[error] ?? "Ocurrió un problema. Revisa los datos e inténtalo otra vez."}</p>}
      {mensaje === "confirmar" && <p className="form-message success" role="status">Te enviamos un correo para confirmar tu dirección. Abre el enlace antes de iniciar sesión.</p>}
      <form action={signUpCustomer} className="auth-form">
        <label>Nombre completo<input name="full_name" autoComplete="name" required minLength={2} placeholder="Nombre y apellido"/></label>
        <label>Teléfono<input name="phone" type="tel" autoComplete="tel" required minLength={7} placeholder="Tu número de teléfono"/></label>
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" required placeholder="tu@correo.com"/></label>
        <label>Contraseña<input name="password" type="password" autoComplete="new-password" required minLength={8} placeholder="Mínimo 8 caracteres"/></label>
        <button className="btn primary auth-submit" type="submit">Crear cuenta →</button>
      </form>
      <p className="auth-switch">¿Ya tienes cuenta? <Link href="/ingresar">Iniciar sesión</Link></p>
      <p className="auth-legal">Al crear una cuenta, podremos utilizar tus datos para gestionar tus solicitudes de servicio.</p>
    </section>
  </main>;
}
