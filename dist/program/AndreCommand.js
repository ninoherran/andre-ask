import { ProjectIndexer } from "../projectIndexer/ProjectIndexer.ts";
import { AndreAgent } from "../agent/AndreAgent.ts";
export class AndreCommand {
    static addTo(program) {
        program.command("andre")
            .option('-p, --project <string>', 'Project path')
            .option('-m, --message <string>', 'Message')
            .action(this.action);
    }
    static async action(options) {
        const projectPath = options.project ?? "./";
        const message = options.message;
        if (!message)
            throw new Error("Message is required.");
        new ProjectIndexer(projectPath).index();
        const andreAgent = new AndreAgent(projectPath);
        const result = await andreAgent.ask(message);
        console.log(result);
    }
}
