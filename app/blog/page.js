import BlogCard from '@/components/BlogCard';
import { getAllPosts } from '@/lib/data';

export default function BlogPage() {
  const posts = getAllPosts();
  
  // Extraer categorías únicas
  const categories = [...new Set(posts.map(post => post.category))];

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Blog</h1>
        <p className="text-xl text-gray-600 dark:text-gray-300">
          Artículos sobre desarrollo web, tecnología y aprendizaje continuo
        </p>
      </div>

      {/* Filtros por categoría */}
      <div className="flex flex-wrap gap-2 justify-center">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
          Todos
        </button>
        {categories.map((category) => (
          <button
            key={category}
            className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            {category}
          </button>
        ))}
      </div>

      {/* Lista de posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      {/* Paginación (simulada) */}
      <div className="flex justify-center space-x-2 mt-12">
        <button className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700">← Anterior</button>
        <button className="px-4 py-2 rounded-lg bg-blue-600 text-white">1</button>
        <button className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700">2</button>
        <button className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700">3</button>
        <button className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700">Siguiente →</button>
      </div>
    </div>
  );
}