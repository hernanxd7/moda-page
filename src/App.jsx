// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import EraDetail from './pages/EraDetail';
import About from './pages/About';
import Header from './components/Header';
import Footer from './components/Footer';

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-20">
        <Routes>
          {/* Si la ruta es "/" (el inicio), mostramos el Home */}
          <Route path="/" element={<Home />} />
          
          {/* Si la ruta es "/epoca/algo", mostramos el Detalle */}
          <Route path="/epoca/:id" element={<EraDetail />} />

          {/* Ruta para la página 'Sobre el Proyecto' */}
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;