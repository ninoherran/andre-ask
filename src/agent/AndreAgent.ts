import {PromptCollection} from "./PromptCollection.ts";
import {ProjectMap} from "../types/SymbolInfo.ts";
import {ConversationManager} from "./ConversationManager.ts";
import {PythonAgentProcess} from "./PythonAgentProcess.ts";

export class AndreAgent {
    private process: PythonAgentProcess;
    private history: ConversationManager;

    constructor(projectMap: ProjectMap) {
        this.process = new PythonAgentProcess("./andreAgent/main.py", "devstral-small-2", PromptCollection.system(projectMap).content);
        this.history = new ConversationManager();
    }

    async ask(message: string): Promise<string> {
        this.history.addUserMessage(message);

        this.process.send({messages: this.history.getMessages()});
        const response = await this.process.readResponse();
        this.history.addAssistantMessage(response);
        return response;
    }

    close(): void {
        this.process.close();
    }
}

