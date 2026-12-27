import Link from "next/link";
import { redirect } from "next/navigation";
import { updatePassword } from "@/app/actions/auth";
import { createClient } from "@/lib/supabase/server";

const errors: Record<string, string> = {
  corta: "La contraseña debe tener al menos 8 caracteres.",
  no_coincide: "Las contraseñas no coinciden.",
  actualizar: "No pudimos actualizar la contraseña. Solicita un enlace nuevo e inténtalo otra vez."
};

export default async function UpdatePasswordPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/ingresar?error=recuperacion");

  return <main className="auth-shell">
    <section className="auth-card">
      <Link className="auth-back" href="/">← Volver al inicio</Link>
      <div className="eyebrow">Carmen Transporte · Seguridad</div>
      <h1 className="auth-title">Crea una contraseña nueva.</h1>
      <p className="auth-copy">Elige una contraseña segura de al menos 8 caracteres. Después tendrás que iniciar sesión nuevamente.</p>
      {error && <p className="form-message error" role="alert">{errors[error] ?? "Ocurrió un problema. Inténtalo de nuevo."}</p>}
      <form action={updatePassword} className="auth-form">
        <label>Nueva contraseña<input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="Mínimo 8 caracteres"/></label>
        <label>Confirma la nueva contraseña<input name="password_confirmation" type="password" autoComplete="new-password" minLength={8} required placeholder="Escribe la contraseña otra vez"/></label>
        <button className="btn primary auth-submit" type="submit">Guardar nueva contraseña →</button>
      </form>
    </section>
  </main>;
}
