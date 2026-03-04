const terminalInput = document.getElementById('terminal-input');
const terminalBody = document.getElementById('terminal-body');

const commands = {
  help: "Comandos: about, skills, contact, clear",
  about: "Fullstack Developer Júnior | Engenharia de Software.",
  skills: "React, Node.js, JavaScript, TypeScript, MongoDB.",
  contact: "Email: Gabrielw.sofw@hotmail.com",
  clear: "clear"
};

terminalInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const input = terminalInput.value.toLowerCase().trim();
    if (input) {
      addLog("> " + input, "#10b981");

      if (commands[input]) {
        if (commands[input] === "clear") {
          terminalBody.innerHTML = "";
        } else {
          addLog(commands[input]);
        }
      } else {
        addLog("Comando não reconhecido.", "#ef4444");
      }
    }
    terminalInput.value = "";
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }
});

function addLog(text, color="#94a3b8") {
  const div = document.createElement("div");
  div.textContent = text;
  div.style.color = color;
  terminalBody.appendChild(div);
}

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
});

document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
