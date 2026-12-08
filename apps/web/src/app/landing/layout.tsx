import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Work_Sans } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-px-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-px-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-px-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Presenxa — Control de Asistencia Inteligente",
  description:
    "Sistema inteligente de control de asistencia con QR dinámico, NFC, DNI con foto antifraude, gestión de turnos y modo kiosco offline-first.",
};

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${outfit.variable} ${workSans.variable} ${jetbrainsMono.variable} px-editorial-root`}
      style={{ backgroundColor: "#f3f3f1", color: "#141413" }}
    >
      <style>{`html, body { background-color: #f3f3f1 !important; color: #141413 !important; }`}</style>
      {children}
    </div>
  );
}
