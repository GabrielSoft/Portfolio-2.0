import { CommandProcessor } from "./CommandProcessor";

export class AdvancedCommandProcessor extends CommandProcessor {
  constructor() {
    super();

    this.registerCommand("help", () =>
      "Comandos: about, skills, contact"
    );

    this.registerCommand("about", () =>
      "Gabriel William | Fullstack Developer Júnior"
    );

    this.registerCommand("skills", () =>
      "React, Node.js, TypeScript, MongoDB"
    );

    this.registerCommand("contact", () =>
      "Email: Gabrielw.sofw@hotmail.com"
    );
  }
}
