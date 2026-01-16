import {Command} from "commander";
import {AndreCommand} from "./AndreCommand.ts";

export class Program {
    private readonly program: Command = new Command();

    mapCommand(): Program {
        AndreCommand.addTo(this.program);
        return this;
    }

    run(): Program {
        this.program.parse();
        return this;
    }
}