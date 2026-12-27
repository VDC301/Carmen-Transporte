import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { submitDriverApplication } from "@/app/actions/auth";

const errors: Record<string, string> = {
  datos: "Indica tu nombre, teléfono y al menos un tipo de servicio.",
  vehiculo: "Revisa el año del vehículo.",
  duplicada: "Ya existe una solicitud de conductor asociada a esta cuenta.",
  envio: "No pudimos enviar la solicitud. Inténtalo más tarde."
};

export default async function DriverApplicationPage({ searchParams }: { searchParams: Promise<{ error?: string; mensaje?: string }> }) {
  const { error, mensaje } = await searchParams;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/ingresar?error=sesion");
  const { data: existing } = await supabase.from("driver_applications").select("status").eq("user_id", user.id).maybeSingle();

  return <main className="auth-shell">
    <section className="auth-card">
      <Link className="auth-back" href="/cuenta">← Mi cuenta</Link>
      <div className="eyebrow">Carmen Transporte · Conductores</div>
      <h1 className="auth-title">Solicita unirte al equipo.</h1>
      <p className="auth-copy">Completa tus datos. Administración revisará la solicitud y decidirá si aprueba tu cuenta de conductor.</p>
      {error && <p className="form-message error" role="alert">{errors[error] ?? "Ocurrió un problema. Inténtalo de nuevo."}</p>}
      {mensaje === "recibida" && <p className="form-message success" role="status">Recibimos tu solicitud. Está pendiente de revisión administrativa; todavía no puedes aceptar servicios.</p>}
      {existing ? <p className="form-message success">Ya tienes una solicitud. Estado: <strong>{existing.status === "pending" ? "Pendiente" : existing.status === "under_review" ? "En revisión" : existing.status === "approved" ? "Aprobada" : "No aprobada"}</strong>.</p> : <form action={submitDriverApplication} className="auth-form">
        <label>Nombre completo<input name="full_name" required minLength={2} defaultValue={user.user_metadata.full_name ?? ""}/></label>
        <label>Teléfono<input name="phone" type="tel" required minLength={7} defaultValue={user.user_metadata.phone ?? ""}/></label>
        <fieldset><legend>¿Qué servicios deseas ofrecer?</legend><label className="check-label"><input type="checkbox" name="service_types" value="passenger"/> Transporte de pasajeros</label><label className="check-label"><input type="checkbox" name="service_types" value="delivery"/> Encomiendas y entregas</label></fieldset>
        <div className="form-divider">Información del vehículo (opcional por ahora)</div>
        <label>Marca<input name="vehicle_make" placeholder="Ej. Toyota"/></label>
        <label>Modelo<input name="vehicle_model" placeholder="Ej. Corolla"/></label>
        <label>Año<input name="vehicle_year" type="number" min="1950" max="2100" placeholder="Año"/></label>
        <label>Color<input name="vehicle_color" placeholder="Color"/></label>
        <label>Placa<input name="license_plate" placeholder="Número de placa"/></label>
        <button className="btn primary auth-submit" type="submit">Enviar solicitud →</button>
      </form>}
    </section>
  </main>;
}
