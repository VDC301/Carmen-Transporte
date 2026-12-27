import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/ingresar");

  const { data: profile } = await supabase.from("profiles").select("full_name, phone, account_status").eq("id", user.id).maybeSingle();
  if (profile?.account_status === "suspended") {
    await supabase.auth.signOut();
    redirect("/ingresar?error=suspendida");
  }

  const { data: application } = await supabase.from("driver_applications").select("status").eq("user_id", user.id).maybeSingle();

  return <main className="auth-shell">
    <section className="auth-card account-card">
      <Link className="auth-back" href="/">← Inicio</Link>
      <div className="eyebrow">Carmen Transporte · Mi cuenta</div>
      <h1 className="auth-title">Hola, {profile?.full_name || "bienvenido"}.</h1>
      <p className="auth-copy">Has iniciado sesión con <strong>{user.email}</strong>.</p>
      <div className="account-detail"><span>Teléfono</span><strong>{profile?.phone || "No agregado"}</strong></div>
      <div className="account-detail"><span>Estado de cuenta</span><strong>{profile?.account_status === "suspended" ? "Suspendida" : "Activa"}</strong></div>
      <div className="account-panel">
        <h2>¿Quieres conducir con Carmen?</h2>
        {application ? <p>Tu solicitud de conductor está: <strong>{application.status === "pending" ? "Pendiente de revisión" : application.status === "under_review" ? "En revisión" : application.status === "approved" ? "Aprobada" : "No aprobada"}</strong>. La aprobación siempre la realiza Administración.</p> : <><p>Envía tus datos para que Administración revise tu solicitud. No podrás ofrecer servicios hasta recibir aprobación.</p><Link className="btn primary" href="/conductor/solicitud">Solicitar registro como conductor →</Link></>}
      </div>
      <form action={signOut}><button className="btn auth-submit" type="submit">Cerrar sesión</button></form>
    </section>
  </main>;
}
