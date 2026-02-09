export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 dark:bg-gray-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Información del blog */}
          <div>
            <h3 className="text-xl font-bold mb-4">MiBlog</h3>
            <p className="text-gray-300">
              Un blog personal creado con Next.js para compartir conocimientos sobre desarrollo web, tecnología y aprendizaje.
            </p>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><a href="/blog" className="text-gray-300 hover:text-white transition-colors">Blog</a></li>
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">Acerca de</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contacto</a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-white transition-colors">Política de Privacidad</a></li>
            </ul>
          </div>

          {/* Redes sociales */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Sígueme</h4>
            <div className="flex space-x-4">
              {['Twitter', 'GitHub', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="bg-gray-700 hover:bg-gray-600 p-2 rounded-lg transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>© {currentYear} MiBlog. Creado con ❤️ usando Next.js.</p>
          <p className="text-sm mt-2">Este es un proyecto educativo para aprender Next.js.</p>
        </div>
      </div>
    </footer>
  );
}