// Layout principal que envuelve todas las páginas
import { Inter } from 'next/font/google'; // Importamos una fuente de Google
import './globals.css'; // Estilos globales
import Header from '@/components/Header'; // Componente Header
import Footer from '@/components/Footer'; // Componente Footer

// Configuramos la fuente Inter
const inter = Inter({ subsets: ['latin'] });

// Metadata para SEO
export const metadata = {
  title: 'Mi Blog Personal - Next.js',
  description: 'Un blog moderno creado con Next.js para principiantes',
};

// Layout Root - se aplica a todas las páginas
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={inter.className}>
        {/* Envuelve todo el contenido en un contenedor */}
        <div className="min-h-screen flex flex-col">
          <Header /> {/* Header visible en todas las páginas */}
          <main className="flex-grow container mx-auto px-4 py-8">
            {children} {/* Aquí se renderiza el contenido de cada página */}
          </main>
          <Footer /> {/* Footer visible en todas las páginas */}
        </div>
      </body>
    </html>
  );
}