import { Instrument_Serif, Geist, JetBrains_Mono } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const geist = Geist({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jb-mono",
  display: "swap",
});

export const metadata = {
  title: "Regal Land Clinic | Architectural Land Dossier",
  description:
    "Modern single-window land acquisition workspace for 30-year title forensics, NA clearances, and corridor assembly in Nashik and Thane.",
};

export default function Idea5Layout({ children }) {
  return (
    <div
      className={`${instrumentSerif.variable} ${geist.variable} ${jetbrainsMono.variable} doc-scope`}
    >
      <link rel="preload" as="image" href="/video/opt/land-poster.webp" fetchPriority="high" />
      {children}
    </div>
  );
}
