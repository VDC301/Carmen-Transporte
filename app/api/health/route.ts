import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("service_zones")
      .select("city, region, country")
      .eq("is_active", true)
      .order("city");

    if (error) {
      return NextResponse.json(
        { status: "error", message: "No fue posible consultar las zonas de servicio." },
        { status: 503 }
      );
    }

    return NextResponse.json({
      status: "connected",
      service: "Carmen Transporte",
      active_zones: data?.length ?? 0,
      zones: data ?? [],
    });
  } catch {
    return NextResponse.json(
      { status: "not_configured", message: "La conexión con Supabase aún no está configurada." },
      { status: 503 }
    );
  }
}
