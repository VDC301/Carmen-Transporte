"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function field(formData: FormData, name: string) {
  return String(formData.get(name) ?? "").trim();
}

async function siteOrigin() {
  // En producción, los correos de autenticación siempre deben volver al dominio oficial,
  // incluso si la solicitud se inició desde una URL de vista previa de Vercel.
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSiteUrl) return configuredSiteUrl.replace(/\/$/, "");

  if (process.env.NODE_ENV === "production") {
    return "https://carmen-transporte.vercel.app";
  }

  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const protocol = h.get("x-forwarded-proto") ?? "http";
  if (!host) throw new Error("No fue posible identificar el dominio.");
  return `${protocol}://${host}`;
}

async function callbackUrl() {
  return `${await siteOrigin()}/auth/callback`;
}

export async function signUpCustomer(formData: FormData) {
  const fullName = field(formData, "full_name");
  const phone = field(formData, "phone");
  const email = field(formData, "email").toLowerCase();
  const password = field(formData, "password");

  if (fullName.length < 2 || phone.length < 7 || !email.includes("@") || password.length < 8) {
    redirect("/registro?error=datos");
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: await callbackUrl(),
      data: { full_name: fullName, phone },
    },
  });

  if (error) redirect("/registro?error=registro");
  redirect("/registro?mensaje=confirmar");
}

export async function signIn(formData: FormData) {
  const email = field(formData, "email").toLowerCase();
  const password = field(formData, "password");
  if (!email.includes("@") || !password) redirect("/ingresar?error=datos");

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/ingresar?error=acceso");

  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("account_status")
      .eq("id", user.id)
      .maybeSingle();

    if (profile?.account_status === "suspended") {
      await supabase.auth.signOut();
      redirect("/ingresar?error=suspendida");
    }
  }

  redirect("/cuenta");
}

export async function requestPasswordReset(formData: FormData) {
  const email = field(formData, "email").toLowerCase();
  if (!email.includes("@")) redirect("/recuperar-contrasena?error=correo");

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${await siteOrigin()}/auth/callback?next=/restablecer-contrasena`,
  });

  if (error) redirect("/recuperar-contrasena?error=envio");
  // Mensaje deliberadamente genérico para no revelar si el correo está registrado.
  redirect("/recuperar-contrasena?mensaje=enviado");
}

export async function updatePassword(formData: FormData) {
  const password = field(formData, "password");
  const confirmation = field(formData, "password_confirmation");
  if (password.length < 8) redirect("/restablecer-contrasena?error=corta");
  if (password !== confirmation) redirect("/restablecer-contrasena?error=no_coincide");

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/ingresar?error=recuperacion");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect("/restablecer-contrasena?error=actualizar");

  await supabase.auth.signOut();
  redirect("/ingresar?mensaje=actualizada");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function submitDriverApplication(formData: FormData) {
  const fullName = field(formData, "full_name");
  const phone = field(formData, "phone");
  const vehicleMake = field(formData, "vehicle_make");
  const vehicleModel = field(formData, "vehicle_model");
  const vehicleYearValue = field(formData, "vehicle_year");
  const vehicleColor = field(formData, "vehicle_color");
  const licensePlate = field(formData, "license_plate");
  const serviceTypes = formData.getAll("service_types").map(String).filter((v) => v === "passenger" || v === "delivery");

  if (fullName.length < 2 || phone.length < 7 || serviceTypes.length === 0) {
    redirect("/conductor/solicitud?error=datos");
  }
  const vehicleYear = vehicleYearValue ? Number(vehicleYearValue) : null;
  if (vehicleYear !== null && (!Number.isInteger(vehicleYear) || vehicleYear < 1950 || vehicleYear > 2100)) {
    redirect("/conductor/solicitud?error=vehiculo");
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/ingresar?error=sesion");

  const { error } = await supabase.from("driver_applications").insert({
    user_id: user.id,
    full_name: fullName,
    phone,
    email: user.email ?? "",
    vehicle_make: vehicleMake || null,
    vehicle_model: vehicleModel || null,
    vehicle_year: vehicleYear,
    vehicle_color: vehicleColor || null,
    license_plate: licensePlate || null,
    service_types: [...new Set(serviceTypes)],
  });

  if (error) {
    if (error.code === "23505") redirect("/conductor/solicitud?error=duplicada");
    redirect("/conductor/solicitud?error=envio");
  }
  redirect("/conductor/solicitud?mensaje=recibida");
}
