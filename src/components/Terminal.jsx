import { useState } from "react";
import { AdvancedCommandProcessor } from "../core/AdvancedCommandProcessor";

const processor = new AdvancedCommandProcessor();

function Terminal() {
  const [lines, setLines] = useState([
    "Gabriel William",
    "Digite 'help' para comandos."
  ]);

  const handleCommand = (e) => {
    if (e.key === "Enter") {
      const input = e.target.value;
      const output = processor.execute(input);

      setLines([...lines, `> ${input}`, output]);
      e.target.value = "";
    }
  };

  return (
    <div className="glass terminal-glow p-4 rounded-lg h-80 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {lines.map((line, index) => (
          <div key={index}>{line}</div>
        ))}
      </div>

      <input
        type="text"
        onKeyDown={handleCommand}
        className="bg-transparent outline-none mt-2 text-white"
        placeholder="Digite um comando..."
      />
    </div>
  );
}

export default Terminal;
