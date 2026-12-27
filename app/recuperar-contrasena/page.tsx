import Link from "next/link";
import { requestPasswordReset } from "@/app/actions/auth";

export default async function RecoverPasswordPage({ searchParams }: { searchParams: Promise<{ error?: string; mensaje?: string }> }) {
  const { error, mensaje } = await searchParams;
  return <main className="auth-shell">
    <section className="auth-card">
      <Link className="auth-back" href="/ingresar">← Volver a iniciar sesión</Link>
      <div className="eyebrow">Carmen Transporte · Seguridad</div>
      <h1 className="auth-title">Recupera tu contraseña.</h1>
      <p className="auth-copy">Escribe el correo electrónico asociado a tu cuenta. Si está registrado, recibirás un enlace para crear una contraseña nueva.</p>
      {error === "correo" && <p className="form-message error" role="alert">Escribe una dirección de correo válida.</p>}
      {error === "envio" && <p className="form-message error" role="alert">No pudimos procesar la solicitud. Inténtalo nuevamente más tarde.</p>}
      {mensaje === "enviado" ? <p className="form-message success" role="status">Si existe una cuenta con ese correo, enviaremos un enlace para restablecer la contraseña. Revisa también tu carpeta de correo no deseado.</p> : <form action={requestPasswordReset} className="auth-form">
        <label>Correo electrónico<input name="email" type="email" autoComplete="email" required placeholder="tu@correo.com"/></label>
        <button className="btn primary auth-submit" type="submit">Enviar enlace →</button>
      </form>}
      <p className="auth-switch">¿Recordaste tu contraseña? <Link href="/ingresar">Iniciar sesión</Link></p>
    </section>
  </main>;
}
