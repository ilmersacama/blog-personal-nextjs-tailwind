// Datos de ejemplo para los posts del blog
export const blogPosts = [
  {
    id: 1,
    title: 'Introducción a Next.js 14',
    excerpt: 'Aprende las nuevas características de Next.js 14 y cómo mejorar el rendimiento de tu aplicación.',
    content: `# Introducción a Next.js 14

Next.js 14 es la última versión del popular framework de React. Incluye características increíbles como:

## Server Actions
Ahora puedes ejecutar código del servidor directamente desde tus componentes React.

## Mejoras en Turbopack
Turbopack es ahora más rápido y estable para desarrollo.

## Partial Prerendering
Una nueva forma de renderizado que combina SSR y estático para mejor performance.

## Cómo empezar
\`\`\`bash
npx create-next-app@latest mi-app
\`\`\`

¡Empieza tu viaje con Next.js hoy mismo!`,
    category: 'Next.js',
    date: '15 Nov 2023',
    readTime: 5,
    author: 'Juan Pérez',
    tags: ['React', 'Next.js', 'Frontend'],
  },
  {
    id: 2,
    title: 'Tailwind CSS: Guía Completa',
    excerpt: 'Domina Tailwind CSS y crea interfaces hermosas sin escribir CSS personalizado.',
    content: 'Contenido completo del post sobre Tailwind CSS...',
    category: 'CSS',
    date: '10 Nov 2023',
    readTime: 8,
    author: 'María García',
    tags: ['CSS', 'Tailwind', 'Diseño'],
  },
  {
    id: 3,
    title: 'React Hooks en Profundidad',
    excerpt: 'Entiende completamente los React Hooks y cómo usarlos efectivamente.',
    content: 'Contenido completo del post sobre React Hooks...',
    category: 'React',
    date: '5 Nov 2023',
    readTime: 10,
    author: 'Carlos López',
    tags: ['React', 'Hooks', 'JavaScript'],
  },
  {
    id: 4,
    title: 'TypeScript para Proyectos React',
    excerpt: 'Añade TypeScript a tus proyectos React para mayor seguridad de tipos.',
    content: 'Contenido completo del post sobre TypeScript...',
    category: 'TypeScript',
    date: '1 Nov 2023',
    readTime: 7,
    author: 'Ana Martínez',
    tags: ['TypeScript', 'React', 'Tipado'],
  },
];

// Obtener todos los posts
export function getAllPosts() {
  return blogPosts;
}

// Obtener un post por ID
export function getPostById(id) {
  return blogPosts.find(post => post.id === parseInt(id));
}

// Obtener posts por categoría
export function getPostsByCategory(category) {
  return blogPosts.filter(post => post.category === category);
}