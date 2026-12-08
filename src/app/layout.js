import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata = {
  title: "Charlie Ash-Farmer, technical artist",
  description:
    "Shaders, procedural tools and scene optimisation in Unreal Engine 5.",
};

const themeScript = `
  let theme;
  try { theme = localStorage.getItem("theme"); } catch {}
  if (!theme) theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = theme;
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      className={`${schibsted.variable} scroll-smooth`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Sets the theme before first paint, so there is no white flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased bg-background text-foreground font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
