export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-4xl font-bold">Acerca de Mi</h1>
      
      <div className="card">
        <div className="flex items-center mb-6">
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 mr-6"></div>
          <div>
            <h2 className="text-2xl font-bold">Desarrollador Web</h2>
            <p className="text-gray-600 dark:text-gray-300">Apasionado por la tecnología y la enseñanza</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <p>
            ¡Hola! Soy un desarrollador web con experiencia en React, Next.js y tecnologías modernas del frontend.
          </p>
          <p>
            Este blog nació de mi pasión por compartir conocimientos y ayudar a otros desarrolladores en su aprendizaje.
          </p>
          <p>
            Creo firmemente en el aprendizaje continuo y en la comunidad de desarrollo como motor de crecimiento profesional.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Habilidades Técnicas</h3>
          <ul className="space-y-2">
            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Git'].map((skill) => (
              <li key={skill} className="flex items-center">
                <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold mb-4">Objetivos del Blog</h3>
          <ul className="space-y-2">
            {[
              'Compartir conocimientos prácticos',
              'Crear comunidad de aprendizaje',
              'Documentar mi propio aprendizaje',
              'Ayudar a principiantes en el desarrollo web'
            ].map((goal) => (
              <li key={goal} className="flex items-center">
                <span className="w-2 h-2 bg-purple-500 rounded-full mr-3"></span>
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}