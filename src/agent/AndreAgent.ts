import {PromptCollection} from "./PromptCollection.ts";
import {ProjectMap} from "../types/SymbolInfo.ts";
import {ConversationManager} from "./ConversationManager.ts";
import ora from "ora";

export class AndreAgent {
    private model: string;
    private projectMap: ProjectMap;
    private history: ConversationManager;

    constructor(model: string, projectMap: ProjectMap) {
        this.model = model;
        this.projectMap = projectMap;
        this.history = new ConversationManager();
    }

    async load(): Promise<void> {
        const loader = ora("Initializing agent... \n").start();
        const body = JSON.stringify({model: this.model, system_prompt: PromptCollection.system(this.projectMap).content});

        const response = await fetch("http://localhost:3010/agent/init", {
            method: "post",
            headers: {"Content-Type": "application/json"},
            body: body
        });

        if (response.ok) {
            loader.succeed("Agent initialized!");
            return;
        }

        throw new Error("Failed to load agent");
    }

    async ask(message: string): Promise<string> {
        const loader = ora("Performing Agent request... \n").start();

        this.history.addUserMessage(message);
        const response = await fetch("http://localhost:3010/agent/invoke", {
            method: "post",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({messages: this.history.getMessages()})
        });
        console.log(response);
        const responseText = await response.text();

        this.history.addAssistantMessage(responseText);

        loader.succeed("LLM request performed!");
        return responseText;
    }
}

