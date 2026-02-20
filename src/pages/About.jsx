// src/pages/About.jsx
import React from 'react';

function About() {
  return (
    <div className="min-h-screen bg-fashion-bg text-fashion-text font-sans pt-24">
      <div className="max-w-4xl mx-auto px-6 py-12 md:py-20 animate-fade-in-up">
        
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-fashion-text mb-8 text-center tracking-tight">
          Sobre el Proyecto
        </h1>
        
        <div className="w-24 h-1 bg-fashion-accent mx-auto mb-12 rounded-full"></div>

        <div className="prose prose-lg mx-auto text-fashion-text/80 leading-relaxed text-justify font-light">
          <p className="text-xl md:text-2xl italic font-serif text-fashion-secondary mb-10 text-center">
            "La moda es un fenómeno en constante evolución..."
          </p>
          
          <p className="mb-6">
            La moda es un fenómeno en constante evolución, moldeado por diversas influencias que van desde la creatividad individual hasta los patrones culturales y sociales.
          </p>
          
          <p className="mb-6">
            Estas influencias desempeñan un papel esencial en la creación y difusión de tendencias y estilos a lo largo del tiempo.
          </p>
          
          <p>
            A través de este proyecto, buscamos explorar cómo cada época ha dejado una huella imborrable en la manera en que nos vestimos y nos expresamos, entendiendo la moda no solo como ropa, sino como un espejo de la historia misma.
          </p>
        </div>

      </div>
    </div>
  );
}

export default About;
