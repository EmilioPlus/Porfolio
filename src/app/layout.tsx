import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Jaiber Higuita | Frontend Developer · React & TypeScript",
  description:
    "Portafolio profesional de Jaiber Emilio Higuita Gómez — Desarrollador Frontend con +4 años de experiencia en React, TypeScript y Next.js. Especializado en interfaces modernas, rendimiento y experiencia de usuario.",
  keywords: [
    "Frontend Developer", "React", "TypeScript", "Next.js", "Medellín",
    "Jaiber Higuita", "Portfolio", "AWS", "MongoDB", "UI/UX",
  ],
  authors: [{ name: "Jaiber Emilio Higuita Gómez" }],
  creator: "Jaiber Higuita",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Jaiber Higuita | Frontend Developer",
    description: "Desarrollador Frontend con +4 años de experiencia construyendo soluciones web modernas.",
    type: "website",
    locale: "es_CO",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var storedTheme = localStorage.getItem("portfolio-theme");
                if (storedTheme) {
                  document.documentElement.setAttribute("data-theme", storedTheme);
                } else {
                  document.documentElement.setAttribute("data-theme", "original");
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
