import { getPostById } from '@/lib/data';
import { notFound } from 'next/navigation';

// Opción 1: Usar async/await en el componente
export async function generateMetadata({ params }) {
  // params es una Promise, necesitamos await
  const { id } = await params;
  const post = getPostById(id);
  
  if (!post) {
    return {
      title: 'Post no encontrado',
    };
  }
  
  return {
    title: `${post.title} - MiBlog`,
    description: post.excerpt,
  };
}

// El componente principal también debe ser async
export default async function BlogPostPage({ params }) {
  // Desestructurar params con await
  const { id } = await params;
  const post = getPostById(id);
  
  if (!post) {
    notFound(); // Mostrar página 404
  }

  return (
    <article className="max-w-4xl mx-auto">
      {/* Header del post */}
      <header className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <span className="bg-blue-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-gray-500 dark:text-gray-400">{post.date}</span>
          <span className="text-gray-500 dark:text-gray-400">•</span>
          <span className="text-gray-500 dark:text-gray-400">{post.readTime} min de lectura</span>
        </div>
        
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mr-3"></div>
          <div>
            <div className="font-semibold">{post.author}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Autor del artículo</div>
          </div>
        </div>
      </header>

      {/* Contenido del post */}
      <div className="prose prose-lg dark:prose-invert max-w-none mb-12">
        {post.content.split('\n\n').map((paragraph, index) => {
          if (paragraph.startsWith('# ')) {
            return <h2 key={index} className="text-2xl font-bold mt-8 mb-4">{paragraph.substring(2)}</h2>;
          } else if (paragraph.startsWith('## ')) {
            return <h3 key={index} className="text-xl font-bold mt-6 mb-3">{paragraph.substring(3)}</h3>;
          } else if (paragraph.startsWith('```')) {
            const code = paragraph.substring(3, paragraph.length - 3);
            return (
              <pre key={index} className="bg-gray-800 text-gray-100 p-4 rounded-lg overflow-x-auto">
                <code>{code}</code>
              </pre>
            );
          } else {
            return <p key={index} className="mb-4">{paragraph}</p>;
          }
        })}
      </div>

      {/* Tags */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3">Etiquetas:</h3>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* Compartir */}
      <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
        <h3 className="text-lg font-semibold mb-4">Comparte este artículo:</h3>
        <div className="flex space-x-4">
          {['Twitter', 'Facebook', 'LinkedIn', 'WhatsApp'].map((platform) => (
            <button
              key={platform}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              {platform}
            </button>
          ))}
        </div>
      </div>
    </article>
  );
}