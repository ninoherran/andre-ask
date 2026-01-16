import {Command} from 'commander';
import ora from "ora";
import {TypeScriptIndexer} from "../projectIndexer/TypeScriptIndexer";

export class AndreCommand {
    static addTo(program: Command) {
        program.command("andre")
            .option('-p, --project <string>', 'Project path')
            .action(this.action)
    }

    private static async action(options: any){
        const projectPath = options.project ?? "./";
        const indexer = new TypeScriptIndexer(projectPath);


        const spinner = ora('Scanner project...').start();
    }
}