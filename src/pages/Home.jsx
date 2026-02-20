// src/pages/Home.jsx
import { Link } from 'react-router-dom';
import { eras } from '../data';

function Home() {
  return (
    <div className="min-h-screen bg-fashion-bg text-fashion-text font-sans selection:bg-fashion-accent selection:text-white">
      <header className="max-w-4xl mx-auto px-6 py-24 text-center animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-fashion-text mb-6 tracking-tight drop-shadow-sm">Evolución de la Moda</h1>
        <div className="w-24 h-1 bg-fashion-accent mx-auto mb-8 rounded-full"></div>
        <h2 className="text-xl md:text-2xl text-fashion-secondary font-medium mb-8 uppercase tracking-[0.2em]">Una Línea de Tiempo Histórica</h2>
        <p className="text-lg text-fashion-text/80 leading-relaxed max-w-2xl mx-auto font-light">Selecciona una época para descubrir cómo la creatividad, la cultura y la sociedad han moldeado las tendencias de vestimenta a lo largo de los siglos.</p>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 auto-rows-fr">
          {eras.map((era, i) => (
            /* AQUÍ ESTÁ LA MAGIA: Cambiamos el <div> por un <Link> que apunta a /epoca/1, /epoca/2, etc. */
            <Link 
              to={`/epoca/${era.id}`}
              key={era.id} 
              className="group flex flex-col h-full bg-fashion-light rounded-none overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500 cursor-pointer border border-fashion-secondary/20"
              style={{ animationDelay: `${i * 150}ms` }}
            >
              <div className="h-64 flex-shrink-0 overflow-hidden bg-neutral-200 relative">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
                <img 
                  src={era.imagePlaceholder} 
                  alt={era.title} 
                  loading="lazy" 
                  className="w-full h-full object-cover object-top transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale-[20%] group-hover:grayscale-0" 
                />
              </div>
              <div className="p-8 flex flex-col flex-grow relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-fashion-bg border border-fashion-secondary/20 rounded-full flex items-center justify-center font-serif text-fashion-accent font-bold shadow-sm z-20">
                    {era.id}
                </div>
                <h3 className="text-xl font-serif font-bold mb-2 text-fashion-text leading-tight mt-2 text-center group-hover:text-fashion-accent transition-colors duration-300">{era.title}</h3>
                {era.subtitle && (
                  <p className="text-sm text-fashion-secondary text-center font-medium italic mb-4">{era.subtitle}</p>
                )}
                <div className="w-12 h-px bg-fashion-secondary/30 mx-auto mb-6"></div>
                
                {/* Mostramos el resumen breve en lugar de los detalles completos */}
                <p className="text-sm leading-relaxed text-center font-light text-fashion-text/70 mb-8 flex-grow line-clamp-4">
                  {era.summary}
                </p>

                <div className="mt-auto pt-6 border-t border-fashion-secondary/10 text-center">
                  <span className="text-fashion-accent font-semibold text-sm uppercase tracking-widest flex items-center justify-center gap-2 group-hover:gap-4 transition-all duration-300">
                    Explorar <span className="text-lg">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Home;