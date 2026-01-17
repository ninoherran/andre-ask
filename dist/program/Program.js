import { Command } from "commander";
import { AndreCommand } from "./AndreCommand.ts";
export class Program {
    program = new Command();
    mapCommand() {
        AndreCommand.addTo(this.program);
        return this;
    }
    run() {
        this.program.parse();
        return this;
    }
}
