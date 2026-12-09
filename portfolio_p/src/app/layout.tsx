import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vaibhav Jaybhaye | Interactive 3D Developer Universe",
  description:
    "Portfolio of Vaibhav Jaybhaye — Python Backend Developer (Automation Technix, Pune) specializing in Django, DRF, FastAPI, Industrial IoT/SCADA, YOLOv8 Computer Vision, and RAG/MCP Agentic AI.",
  keywords: [
    "Vaibhav Jaybhaye",
    "Python Backend Developer",
    "Django",
    "FastAPI",
    "Industrial IoT",
    "SCADA",
    "YOLOv8",
    "OpenCV",
    "Agentic AI",
    "MCP",
    "Google ADK",
    "Pune",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[#FFE01B] selection:text-[#241C15]">
        {children}
      </body>
    </html>
  );
}
