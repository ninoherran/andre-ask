import {Command} from 'commander';
import {createPromptModule} from "inquirer";
import {ProjectIndexer} from "../projectIndexer/ProjectIndexer.ts";
import {PythonAgentAPI} from "../agent/andreAgent/PythonAgentAPI.ts";
import {AndreAgent} from "../agent/AndreAgent.ts";
import * as Console from "node:console";

export class AndreCommand {
    static addTo(program: Command) {
        program.command("andre")
            .option('-p, --project <string>', 'Project path')
            .option('-m, --model <string>', 'Message')
            .action(this.action)
    }

    private static async action(options: any) {
        const projectPath: string = options.project ?? "./";
        const model = options.model ?? "devstral-small-2";
        const pythonAgentAPI = new PythonAgentAPI();
        const askUser = createPromptModule();

        await pythonAgentAPI.waitStart();
        const projectMap = new ProjectIndexer(projectPath).index();
        const andreAgent = new AndreAgent(model, projectMap);
        await andreAgent.load();

        const userPrompt: string = (await askUser({name: "prompt", message: "Quel est votre question ?"})).prompt;
        console.clear();

        const result = await andreAgent.ask(userPrompt);
        console.clear();

        Console.log(result);

        pythonAgentAPI.stop();
    }
}