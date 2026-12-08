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

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={schibsted.variable}>
      <body className="antialiased bg-background text-foreground font-sans">
        <div
          id="scroll-root"
          className="h-dvh w-full overflow-x-hidden overflow-y-auto scroll-smooth"
        >
          {children}
        </div>

        <div id="modal-root" />
        <Analytics />
      </body>
    </html>
  );
}
