export class CommandProcessor {
  constructor() {
    this.commands = {};
  }

  registerCommand(name, handler) {
    this.commands[name] = handler;
  }

  execute(command) {
    if (this.commands[command]) {
      return this.commands[command]();
    }
    return "Comando não encontrado.";
  }
}
