import {Command} from 'commander';
import ora from "ora";
import {ProjectIndexer} from "../projectIndexer/ProjectIndexer.ts";

export class AndreCommand {
    static addTo(program: Command) {
        program.command("andre")
            .option('-p, --project <string>', 'Project path')
            .action(this.action)
    }

    private static async action(options: any) {
        const projectPath = options.project ?? "./";

        const spinner = ora('Scanner project...').start();
        const projectIndexer = new ProjectIndexer(projectPath);
        projectIndexer.index();
        spinner.succeed('Project scanned');
    }
}