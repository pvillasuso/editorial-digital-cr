import React, { useState, useEffect } from 'react';

// Iconos minimalistas en trazo fino
const IconBook = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
  </svg>
);

const IconFeather = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"></path>
    <line x1="16" y1="8" x2="2" y2="22"></line>
    <line x1="17.5" y1="15" x2="9" y2="15"></line>
  </svg>
);

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Carga de Tailwind y fuentes clásicas de biblioteca
    const script = document.createElement("script");
    script.src = "https://cdn.tailwindcss.com";
    document.head.appendChild(script);

    const fontLink = document.createElement("link");
    fontLink.href = "https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,700;1,400&family=Montserrat:wght@300;400;600&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);

    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FDFCF8] text-[#1a1a1a]" style={{ fontFamily: "'Montserrat', sans-serif" }}>
      
      {/* Navegación Sobria */}
      <nav className={`fixed w-full z-50 transition-all duration-700 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="border border-[#1a1a1a] p-2">
              <IconBook className="w-5 h-5" />
            </div>
            <span className="text-lg font-light tracking-[0.3em] uppercase italic" style={{ fontFamily: "'Lora', serif" }}>
              Editorial Digital <span className="font-bold not-italic">CR</span>
            </span>
          </div>
          <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.2em] font-semibold">
            <a href="#servicios" className="hover:opacity-50 transition-opacity">Servicios</a>
            <a href="#acervo" className="hover:opacity-50 transition-opacity">Portafolio</a>
            <a href="#contacto" className="border-b border-[#1a1a1a] pb-1 hover:opacity-50 transition-opacity">Contacto</a>
          </div>
        </div>
      </nav>

      {/* Hero: Con Imagen de Fondo Suave */}
      <section className="relative min-h-screen flex items-center px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop" 
            alt="Biblioteca clásica" 
            className="w-full h-full object-cover opacity-[0.07] grayscale"
          />
        </div>
        
        <div className="container mx-auto max-w-6xl relative z-10 pt-20">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-7">
              <h1 className="text-6xl md:text-8xl font-normal leading-tight mb-8" style={{ fontFamily: "'Lora', serif" }}>
                Preservamos el <span className="italic">legado</span> del papel.
              </h1>
              <p className="text-xl font-light text-zinc-600 leading-relaxed max-w-xl mb-12 border-l-2 border-stone-200 pl-8">
                En el corazón de San José, transformamos bibliotecas físicas y manuscritos en tesoros digitales accesibles para todo el mundo.
              </p>
              <div className="flex gap-8">
                <button className="bg-[#1a1a1a] text-white px-10 py-5 text-xs uppercase tracking-widest font-bold hover:bg-stone-800 transition-all shadow-xl shadow-black/10">
                  Explorar Servicios
                </button>
              </div>
            </div>
            <div className="md:col-span-5 relative">
              <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-2xl relative group">
                <img 
                  src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=1000&auto=format&fit=crop" 
                  alt="Libros antiguos y café" 
                  className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 border-[15px] border-[#FDFCF8]/10 pointer-events-none"></div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 shadow-xl hidden lg:block">
                <p className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Estándar Editorial</p>
                <p className="font-serif italic text-lg">Calidad ISO 9001</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Servicios: Layout Editorial con Imágenes Contextuales */}
      <section id="servicios" className="py-32 bg-white border-y border-stone-100">
        <div className="container mx-auto px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row gap-20">
            <div className="md:w-1/3 sticky top-32 h-fit">
              <h2 className="text-xs uppercase tracking-[0.4em] font-bold text-stone-400 mb-6 italic">Experticia Nacional</h2>
              <p className="text-4xl font-normal leading-tight mb-8" style={{ fontFamily: "'Lora', serif" }}>
                Un proceso curado para cada página.
              </p>
              <img 
                src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=800&auto=format&fit=crop" 
                alt="Escritura a mano" 
                className="w-full h-48 object-cover grayscale opacity-60 rounded-sm"
              />
            </div>
            
            <div className="md:w-2/3 grid gap-32">
              <div className="group">
                <div className="mb-8 overflow-hidden aspect-video rounded-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1000&auto=format&fit=crop" 
                    alt="Maquetación editorial" 
                    className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="flex gap-10">
                  <div className="text-stone-300 text-5xl font-light italic">01</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Maquetación de Autor</h3>
                    <p className="text-stone-500 leading-relaxed font-light text-lg">
                      Diseñamos la arquitectura de su libro. Desde la elección de la familia tipográfica hasta el control de viudas y huérfanas, aseguramos que su obra respire elegancia en cada párrafo.
                    </p>
                  </div>
                </div>
              </div>

              <div className="group">
                <div className="mb-8 overflow-hidden aspect-video rounded-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=1000&auto=format&fit=crop" 
                    alt="Digitalización de libros" 
                    className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-700"
                  />
                </div>
                <div className="flex gap-10">
                  <div className="text-stone-300 text-5xl font-light italic">02</div>
                  <div>
                    <h3 className="text-2xl font-bold mb-4 uppercase tracking-tighter">Digitalización de Rescate</h3>
                    <p className="text-stone-500 leading-relaxed font-light text-lg">
                      Escaneo de alta fidelidad para documentos que no pueden ser reemplazados. Limpieza digital y OCR avanzado para que el conocimiento sea infinito.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portafolio Visual (Acervo) */}
      <section id="acervo" className="py-32 bg-[#FDFCF8]">
        <div className="container mx-auto px-8 max-w-6xl text-center mb-20">
          <h2 className="text-xs uppercase tracking-[0.5em] font-bold text-stone-400 mb-4">Muestras de Trabajo</h2>
          <p className="text-5xl" style={{ fontFamily: "'Lora', serif" }}>Nuestro Acervo</p>
        </div>
        
        <div className="grid md:grid-cols-4 gap-4 px-4">
          <div className="aspect-[4/5] bg-stone-200 overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?q=80&w=800&auto=format&fit=crop" alt="Libro 1" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="aspect-[4/5] bg-stone-200 overflow-hidden group mt-12">
            <img src="https://images.unsplash.com/photo-1474932430478-3a7fb9065ba0?q=80&w=800&auto=format&fit=crop" alt="Libro 2" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="aspect-[4/5] bg-stone-200 overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1589998059171-988d887df646?q=80&w=800&auto=format&fit=crop" alt="Libro 3" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="aspect-[4/5] bg-stone-200 overflow-hidden group mt-12">
            <img src="https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=800&auto=format&fit=crop" alt="Libro 4" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </section>

      {/* Frase / Ambiente */}
      <section className="py-40 bg-white text-center px-8 relative overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1513001900722-370f803f498d?q=80&w=1000&auto=format&fit=crop" 
          alt="Papel textura" 
          className="absolute inset-0 w-full h-full object-cover opacity-[0.03] pointer-events-none"
        />
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="mb-12 flex justify-center opacity-30 text-[#1a1a1a]">
            <IconFeather className="w-12 h-12" />
          </div>
          <blockquote className="text-4xl md:text-5xl italic text-stone-800 leading-relaxed mb-12" style={{ fontFamily: "'Lora', serif" }}>
            "Digitalizar es dar una segunda vida al pensamiento."
          </blockquote>
          <div className="h-20 w-[1px] bg-stone-300 mx-auto"></div>
        </div>
      </section>

      {/* Formulario de Contacto Sobrio */}
      <section id="contacto" className="py-32 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-8 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl mb-8" style={{ fontFamily: "'Lora', serif" }}>Demos el <span className="italic">primer</span> paso.</h2>
              <p className="text-stone-400 font-light text-lg leading-relaxed mb-12">
                Ya sea un solo manuscrito o una biblioteca institucional completa, estamos listos para asesorarle. Atendemos proyectos en todo Costa Rica.
              </p>
              <div className="space-y-4 text-stone-300 text-sm tracking-widest uppercase">
                <p>San José, Barrio Amón</p>
                <p>info@editorialdigital.cr</p>
                <p>+506 2200 0000</p>
              </div>
            </div>
            
            <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
              <div className="border-b border-stone-700 pb-4">
                <label className="text-[10px] uppercase tracking-widest text-stone-500 block mb-2 font-bold">Nombre Completo</label>
                <input type="text" className="bg-transparent w-full focus:outline-none text-xl font-light py-2" placeholder="Juan Pérez" />
              </div>
              <div className="border-b border-stone-700 pb-4">
                <label className="text-[10px] uppercase tracking-widest text-stone-500 block mb-2 font-bold">Correo Electrónico</label>
                <input type="email" className="bg-transparent w-full focus:outline-none text-xl font-light py-2" placeholder="juan@ejemplo.com" />
              </div>
              <div className="border-b border-stone-700 pb-4">
                <label className="text-[10px] uppercase tracking-widest text-stone-500 block mb-2 font-bold">Detalles del Proyecto</label>
                <textarea rows="2" className="bg-transparent w-full focus:outline-none text-xl font-light py-2 resize-none" placeholder="Maquetación de novela..."></textarea>
              </div>
              <button className="w-full border border-white/30 px-16 py-6 text-xs uppercase tracking-[0.3em] font-bold hover:bg-white hover:text-black transition-all duration-700">
                Enviar Solicitud
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer Minimal */}
      <footer className="py-12 bg-black text-white px-8 border-t border-white/5">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[10px] tracking-[0.5em] uppercase font-light opacity-60">San José, Costa Rica</div>
          <div className="text-[10px] tracking-[0.5em] uppercase font-light opacity-30">© {new Date().getFullYear()} Editorial Digital CR</div>
          <div className="flex gap-8 opacity-40">
             <span className="text-[10px] uppercase font-bold tracking-widest">Pura Vida</span>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default App;