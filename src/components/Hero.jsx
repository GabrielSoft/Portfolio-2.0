import Terminal from "./Terminal";

function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center w-full">
        
        <div className="space-y-6">
          <p className="text-emerald-400 font-mono uppercase tracking-widest text-sm">
            Fullstack Developer Júnior
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight text-white">
            Gabriel <span className="text-emerald-400">William</span>
          </h1>

          <p className="text-gray-400 text-lg max-w-xl">
            Estudante de Engenharia de Software a construir aplicações modernas com
            React, Node.js e arquitetura escalável.
          </p>

          <div className="flex gap-6 flex-wrap pt-4">
            <a href="#projects"
               className="px-8 py-4 bg-emerald-400 text-black font-bold rounded-xl hover:scale-105 transition">
              Ver Projetos
            </a>

            <a href="#contact"
               className="px-8 py-4 border border-emerald-400 text-white rounded-xl hover:bg-emerald-400/10 transition">
              Contacto
            </a>
          </div>
        </div>

        <Terminal />
      </div>
    </section>
  );
}

export default Hero;