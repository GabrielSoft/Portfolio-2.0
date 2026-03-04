import { useEffect } from "react";
import Hero from "./components/Hero";
import "./styles/global.css"; // Certifique-se que o caminho está correto

function App() {
  // Lógica para revelar elementos ao fazer scroll
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    });

    const elements = document.querySelectorAll(".reveal");
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative bg-black min-h-screen text-slate-50">
      
      {/* Background Global */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(16,185,129,0.25),transparent_60%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,black_85%)]"></div>
      </div>
      <div className="scanline"></div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 px-6 py-4 glass">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-mono font-bold tracking-widest text-sm text-white">
            GABRIEL_DEV
          </span>
          <nav className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest text-gray-400">
            <a href="#about" className="hover:text-emerald-400 transition-colors">Sobre</a>
            <a href="#projects" className="hover:text-emerald-400 transition-colors">Projetos</a>
            <a href="#contact" className="hover:text-emerald-400 transition-colors">Contacto</a>
          </nav>
        </div>
      </header>

      <main className="pt-32">
        <Hero />

        {/* POR QUE ME CONTRATAR */}
        <section className="py-20 text-center reveal">
          <h2 className="text-4xl font-bold mb-12">Por que me contratar?</h2>
          <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
            <div>
              <h3 className="text-emerald-400 font-bold text-xl">Código Limpo</h3>
              <p className="text-gray-400 mt-2">Boas práticas e organização.</p>
            </div>
            <div>
              <h3 className="text-emerald-400 font-bold text-xl">Aprendizado Rápido</h3>
              <p className="text-gray-400 mt-2">Evolução constante e adaptação rápida.</p>
            </div>
            <div>
              <h3 className="text-emerald-400 font-bold text-xl">Comprometimento</h3>
              <p className="text-gray-400 mt-2">Responsabilidade e foco na entrega.</p>
            </div>
          </div>
        </section>

        {/* PROJETOS */}
        <section id="projects" className="py-20 reveal">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-4xl font-bold mb-12">Projetos</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-bold text-emerald-400">Sistema de Gestão</h3>
                <p className="text-gray-400 mt-3 text-sm">
                  Aplicação fullstack com autenticação JWT e dashboard administrativo.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-bold text-emerald-400">API REST Node</h3>
                <p className="text-gray-400 mt-3 text-sm">
                  API estruturada com Express e MongoDB.
                </p>
              </div>
              <div className="glass rounded-2xl p-6">
                <h3 className="text-xl font-bold text-emerald-400">Landing Page</h3>
                <p className="text-gray-400 mt-3 text-sm">
                  Página otimizada para performance e conversão.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contact" className="py-20 text-center reveal">
          <h2 className="text-5xl font-bold mb-6">
            Vamos <span className="text-emerald-400">construir algo?</span>
          </h2>
          <p className="text-gray-400 mb-8">
            Disponível para oportunidades como Desenvolvedor Fullstack Júnior.
          </p>
          <a href="mailto:Gabrielw.sofw@hotmail.com"
             className="px-8 py-4 glass text-white rounded-xl font-mono hover:bg-emerald-400/10 transition inline-block">
            Gabrielw.sofw@hotmail.com
          </a>
        </section>

      </main>

      <footer className="py-10 text-center border-t border-white/10 mt-10">
        <p className="text-xs font-mono text-gray-500">
          © {new Date().getFullYear()} Gabriel William
        </p>
      </footer>
    </div>
  );
}

export default App;