import type { Metadata, Viewport } from "next";
import { Orbitron, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ModalProvider } from "@/components/ModalContext";
import { AmbientBackground } from "@/components/AmbientBackground";
import { Header } from "@/components/Header";
import { ContactModal } from "@/components/ContactModal";

// Futuristic display face for headings; clean, readable face for body copy.
const display = Orbitron({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Creative Game Dev Studio — Full-Cycle Game Development",
  description:
    "We craft exceptional games that captivate players worldwide. Full-cycle 2D and 3D game development across mobile, PC and console — from concept to polished release.",
  keywords: [
    "game development",
    "Unity",
    "Unreal Engine",
    "2D games",
    "3D games",
    "game art",
    "game studio",
  ],
  authors: [{ name: "Creative Game Dev Studio" }],
  openGraph: {
    title: "Creative Game Dev Studio",
    description:
      "Full-cycle game development studio crafting innovative 2D and 3D experiences.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#191c23",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans">
        <ModalProvider>
          <AmbientBackground />
          <Header />
          {children}
          <ContactModal />
        </ModalProvider>
      </body>
    </html>
  );
}
