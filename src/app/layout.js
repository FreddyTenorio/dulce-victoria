import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Dulce Victoria | Pastelería Artesanal",
  description: "Los mejores pasteles y postres personalizados en Lima, Villa el salvador. Haz tu pedido online.",
  // NOTA: Ya no necesitamos definir 'icons' aquí porque Next.js detecta automáticamente el archivo en src/app/icon.png
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" translate="no" className="notranslate">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          
          <main className="grow">
            {children}
          </main>

          <Footer />
          
        </div>
      </body>
    </html>
  );
}