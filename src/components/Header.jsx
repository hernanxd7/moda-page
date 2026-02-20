import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-fashion-bg/90 backdrop-blur-md border-b border-fashion-secondary/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-bold text-fashion-text tracking-tighter hover:text-fashion-accent transition-colors duration-300">
          MODA<span className="text-fashion-accent">.</span>HISTORIA
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-fashion-text hover:text-fashion-accent uppercase tracking-widest transition-colors duration-300">
            Inicio
          </Link>
          <a href="#timeline" className="text-sm font-medium text-fashion-secondary hover:text-fashion-accent uppercase tracking-widest transition-colors duration-300">
            Línea de Tiempo
          </a>
          <Link to="/about" className="text-sm font-medium text-fashion-secondary hover:text-fashion-accent uppercase tracking-widest transition-colors duration-300">
            Sobre el Proyecto
          </Link>
        </nav>

        {/* Mobile Menu Button (Decorative for now) */}
        <button className="md:hidden text-fashion-text hover:text-fashion-accent transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
