import Link from "next/link";
import { signIn } from "@/app/actions/auth";

const errors: Record<string, string> = {
  datos: "Escribe un correo válido y tu contraseña.",
  acceso: "No pudimos iniciar sesión. Revisa tu correo y contraseña.",
  suspendida: "Esta cuenta está suspendida. Comunícate con Carmen Transporte.",
  sesion: "Inicia sesión para continuar.",
  confirmacion: "No pudimos confirmar el correo. Solicita un nuevo enlace de confirmación."
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <main className="auth-shell">
    <section className="auth-card">
      <Link className="auth-back" href="/">← Volver al inicio</Link>
      <div className="eyebrow">Carmen Transporte · Acceso</div>
      <h1 className="auth-title">Bienvenido de nuevo.</h1>
      <p className="auth-copy">Inicia sesión con el correo electrónico y la contraseña de tu cuenta.</p>
      {error && <p className="form-message error" role="alert">{errors[error] ?? "Ocurrió un problema. Inténtalo de nuevo."}</p>}
      <form action={signIn} className="auth-form">
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" required placeholder="tu@correo.com"/></label>
        <label>Contraseña<input name="password" type="password" autoComplete="current-password" required placeholder="Tu contraseña"/></label>
        <button className="btn primary auth-submit" type="submit">Iniciar sesión →</button>
      </form>
      <p className="auth-switch">¿Todavía no tienes cuenta? <Link href="/registro">Crear cuenta</Link></p>
    </section>
  </main>;
}
