import BlogCard from '@/components/BlogCard';
import { getAllPosts } from '@/lib/data';
import Link from 'next/link';

export default function HomePage() {
  const posts = getAllPosts();
  const featuredPost = posts[0]; // Primer post como destacado

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bienvenido a <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">MiBlog</span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Un espacio para compartir conocimientos sobre desarrollo web, tecnologías modernas y mejores prácticas.
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/blog" className="btn-primary">
            Explorar Artículos
          </Link>
          <Link href="/about" className="btn-secondary">
            Conóceme
          </Link>
        </div>
      </section>

      {/* Post Destacado */}
      <section>
        <h2 className="text-3xl font-bold mb-6">Artículo Destacado</h2>
        <div className="card">
          <div className="md:flex">
            <div className="md:w-2/3 p-6">
              <div className="flex items-center mb-4">
                <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mr-3">
                  {featuredPost.category}
                </span>
                <span className="text-gray-500 dark:text-gray-400">{featuredPost.date}</span>
              </div>
              <h3 className="text-2xl font-bold mb-3">{featuredPost.title}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">{featuredPost.excerpt}</p>
              <Link 
                href={`/blog/${featuredPost.id}`}
                className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                Leer artículo completo
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
            <div className="md:w-1/3 bg-gradient-to-br from-blue-400 to-purple-500 rounded-r-xl"></div>
          </div>
        </div>
      </section>

      {/* Últimos Artículos */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Últimos Artículos</h2>
          <Link href="/blog" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
            Ver todos →
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(1, 4).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Estadísticas */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { number: posts.length, label: 'Artículos Publicados' },
          { number: '5+', label: 'Categorías' },
          { number: '100+', label: 'Lectores Mensuales' },
          { number: '★ 4.9', label: 'Valoración' },
        ].map((stat, index) => (
          <div key={index} className="card text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">{stat.number}</div>
            <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Newsletter */}
      <section className="card text-center">
        <h3 className="text-2xl font-bold mb-4">¡No te pierdas nada!</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Suscríbete para recibir los últimos artículos directamente en tu correo.
        </p>
        <form className="max-w-md mx-auto flex">
          <input
            type="email"
            placeholder="tu@email.com"
            className="flex-grow px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <button type="submit" className="btn-primary rounded-l-none">
            Suscribirse
          </button>
        </form>
      </section>
    </div>
  );
}