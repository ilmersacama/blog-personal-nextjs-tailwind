import Link from 'next/link';
import Image from 'next/image';

export default function BlogCard({ post }) {
  return (
    <article className="card group hover:-translate-y-1">
      {/* Imagen del post */}
      <div className="relative h-48 mb-4 overflow-hidden rounded-lg">
        <div className="w-full h-full bg-gradient-to-r from-blue-400 to-purple-500 group-hover:scale-105 transition-transform duration-300">
          {/* Placeholder para imagen - en un proyecto real usarías Image de Next.js */}
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-white text-lg font-semibold">{post.category}</span>
          </div>
        </div>
        {/* Badge de categoría */}
        <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {post.category}
        </span>
      </div>

      {/* Contenido del post */}
      <div>
        <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <span>{post.date}</span>
          <span className="mx-2">•</span>
          <span>{post.readTime} min de lectura</span>
        </div>
        
        <h3 className="text-xl font-bold mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          <Link href={`/blog/${post.id}`}>{post.title}</Link>
        </h3>
        
        <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
          {post.excerpt}
        </p>
        
        {/* Autor y enlace */}
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mr-2"></div>
            <span className="text-sm font-medium">{post.author}</span>
          </div>
          
          <Link 
            href={`/blog/${post.id}`}
            className="text-blue-600 dark:text-blue-400 font-semibold text-sm hover:underline"
          >
            Leer más →
          </Link>
        </div>
      </div>
    </article>
  );
}