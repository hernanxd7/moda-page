// src/pages/EraDetail.jsx
import { useParams, Link } from 'react-router-dom';
import { eras } from '../data';
import { useEffect } from 'react';

function EraDetail() {
  const { id } = useParams();
  const era = eras.find(e => e.id === parseInt(id));

  // Scroll al inicio al cargar la página
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!era) return (
    <div className="min-h-screen bg-fashion-bg flex items-center justify-center">
        <div className="text-center">
            <h2 className="text-3xl font-serif text-fashion-text mb-4">Época no encontrada</h2>
            <Link to="/" className="text-fashion-accent hover:underline">Volver al inicio</Link>
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-fashion-bg text-fashion-text font-sans selection:bg-fashion-accent selection:text-white">
      
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center animate-fade-in-up">
            
            {/* Columna de Imagen */}
            <div className="order-2 lg:order-1 relative group">
                <div className="absolute inset-0 border-2 border-fashion-accent/30 translate-x-4 translate-y-4 rounded-sm transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                <div className="relative overflow-hidden rounded-sm shadow-2xl bg-neutral-200 aspect-[3/4] lg:aspect-[4/5]">
                    <img 
                        src={era.imagePlaceholder} 
                        alt={era.title} 
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out" 
                    />
                </div>
            </div>

            {/* Columna de Texto */}
            <div className="order-1 lg:order-2">
                <div className="inline-block px-3 py-1 border border-fashion-secondary/30 rounded-full text-xs font-bold text-fashion-secondary uppercase tracking-widest mb-6">
                    Era {era.id}
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-fashion-text mb-4 leading-tight">
                    {era.title}
                </h1>
                {era.subtitle && (
                  <h2 className="text-xl md:text-2xl text-fashion-secondary font-medium mb-8 italic">
                    {era.subtitle}
                  </h2>
                )}
                <div className="w-20 h-1 bg-fashion-accent mb-10"></div>
                
                <div className="space-y-6 text-lg text-fashion-text/80 leading-relaxed font-light">
                    {era.details.map((detail, index) => (
                        <p key={index} className="pl-4 border-l-2 border-fashion-secondary/20 hover:border-fashion-accent transition-colors duration-300">
                            {detail}
                        </p>
                    ))}
                </div>

                <div className="mt-12 pt-8 border-t border-fashion-secondary/10 flex justify-between items-center">
                    {/* Navegación entre eras (opcional, pero queda bien) */}
                    {parseInt(id) > 1 ? (
                        <Link to={`/epoca/${parseInt(id) - 1}`} className="text-fashion-secondary hover:text-fashion-accent transition-colors text-sm uppercase tracking-wider font-medium">
                            ← Anterior
                        </Link>
                    ) : <div></div>}
                    
                    {parseInt(id) < eras.length ? (
                        <Link to={`/epoca/${parseInt(id) + 1}`} className="text-fashion-secondary hover:text-fashion-accent transition-colors text-sm uppercase tracking-wider font-medium">
                            Siguiente →
                        </Link>
                    ) : <div></div>}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
}

export default EraDetail;
