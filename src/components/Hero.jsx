import Terminal from "./Terminal";

function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="grid md:grid-cols-2 gap-10 max-w-6xl w-full">
        <div>
          <h1 className="text-5xl font-bold">
            Gabriel <span style={{color:"#10b981"}}>William</span>
          </h1>
          <p className="mt-4 text-gray-400">
            Estudante de Engenharia de Software focado em aplicações modernas e escaláveis.
          </p>
        </div>

        <Terminal />
      </div>
    </section>
  );
}

export default Hero;
