import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Carmen Transporte | Viajes y Encomiendas",
  description: "Plataforma de transporte de pasajeros y encomiendas.",
  applicationName: "Carmen Transporte",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Carmen" }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090a0c"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}