import { useState, useRef, useEffect } from "react";
import { AdvancedCommandProcessor } from "../core/AdvancedCommandProcessor";

const processor = new AdvancedCommandProcessor();

function Terminal() {
  const [lines, setLines] = useState([
    { text: "> Gabriel William", color: "text-emerald-400" },
    { text: "Fullstack Developer Júnior", color: "text-gray-300" },
    { text: "Status: Disponível para oportunidades", color: "text-emerald-300" },
    { text: "Digite 'help' para comandos.", color: "text-gray-500 italic" }
  ]);
  const [inputValue, setInputValue] = useState("");
  const endOfTerminalRef = useRef(null);

  // Fazer scroll automático para o fundo sempre que uma nova linha é adicionada
  useEffect(() => {
    endOfTerminalRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const input = inputValue.toLowerCase().trim();
      if (input) {
        if (input === "clear") {
          setLines([]);
        } else {
          const output = processor.execute(input);
          setLines(prev => [
            ...prev,
            { text: `> ${input}`, color: "text-emerald-400" },
            { text: output, color: output === "Comando não encontrado." ? "text-red-500" : "text-gray-300" }
          ]);
        }
      }
      setInputValue(""); // Limpar o input
    }
  };

  return (
    <div className="glass rounded-lg overflow-hidden flex flex-col font-mono text-sm terminal-glow h-80">
      <div className="bg-white/10 px-4 py-2 border-b border-white/10">
        <span className="text-xs opacity-70 uppercase tracking-widest text-gray-300">
          terminal_v2.0
        </span>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-1">
        {lines.map((line, index) => (
          <div key={index} className={line.color}>
            {line.text}
          </div>
        ))}
        <div ref={endOfTerminalRef} />
      </div>

      <div className="p-4 pt-0 flex items-center gap-2">
        <span className="text-emerald-400 animate-pulse">{">"}</span>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleCommand}
          className="bg-transparent border-none outline-none flex-1 text-emerald-400"
          autoFocus
          spellCheck="false"
        />
      </div>
    </div>
  );
}

export default Terminal;