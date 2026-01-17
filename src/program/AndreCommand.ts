import {Command} from 'commander';
import {ProjectIndexer} from "../projectIndexer/ProjectIndexer.ts";
import {AndreAgent} from "../agent/AndreAgent.ts";

export class AndreCommand {
    static addTo(program: Command) {
        program.command("andre")
            .option('-p, --project <string>', 'Project path')
            .option('-m, --message <string>', 'Message')
            .action(this.action)
    }

    private static async action(options: any) {
        const projectPath: string = options.project ?? "./";
        const message = options.message;
        if (!message)
            throw new Error("Message is required.");

        const projectMap = new ProjectIndexer(projectPath).index();

        const andreAgent = new AndreAgent(projectMap);
        const result = await andreAgent.ask(message);

        console.log(result);
    }
}