import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Portofolio Saya",
  description: "Website portofolio pribadi dengan Next.js dan TailwindCSS",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="bg-gradient-to-b from-blue-50 via-white to-blue-100 text-gray-800">
        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-md">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
            <Link href="/" className="text-2xl font-bold text-blue-700">
              Portofolio<span className="text-blue-500">.</span>
            </Link>

            <nav className="hidden md:flex space-x-8 font-medium text-gray-700">
              <Link href="/" className="hover:text-blue-600 transition-colors">
                Home
              </Link>
              <Link href="#tentang" className="hover:text-blue-600 transition-colors">
                Tentang Saya
              </Link>
              <Link href="#resume" className="hover:text-blue-600 transition-colors">
                Resume
              </Link>
              <Link href="#portofolio" className="hover:text-blue-600 transition-colors">
                Portofolio
              </Link>
              <Link href="#kontak" className="hover:text-blue-600 transition-colors">
                Kontak
              </Link>
            </nav>

            <button className="bg-blue-600 text-white px-5 py-2 rounded-full hover:bg-blue-700 transition-all">
              Hubungi Saya
            </button>
          </div>
        </header>
        
        <main className="max-w-6xl mx-auto px-6 py-12">{children}</main>

        <footer className="bg-blue-700 text-white text-center py-4 mt-16">
          <p>© 2025 Dibuat dengan 💙 menggunakan Next.js & TailwindCSS</p>
        </footer>
      </body>
    </html>
  );
}
