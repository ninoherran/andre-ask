import { ToolRegistry } from "./ToolRegistry.ts";
import { ContextManager } from "../ContextManager.ts";
import { PromptCollection } from "./PromptCollection.ts";
import { ToolCallExtractor } from "./ToolCallExtractor.ts";
import { ToolExecutor } from "./ToolExecutor.ts";
import { OllamaChatService } from "./OllamaChatService.ts";
import { ConversationManager } from "./ConversationManager.ts";
import ora from "ora";
/**
 * Agent principal orchestrant les interactions avec le LLM.
 * Responsabilité: coordonner les différents services pour répondre aux questions.
 */
export class AndreAgent {
    MODEL = 'devstral-small-2';
    registry;
    context;
    conversation;
    chatService;
    constructor(projectPath) {
        this.registry = new ToolRegistry(projectPath);
        this.context = new ContextManager(projectPath);
        this.conversation = new ConversationManager();
        const toolExtractor = new ToolCallExtractor();
        const toolExecutor = new ToolExecutor(this.registry);
        this.chatService = new OllamaChatService(toolExtractor, toolExecutor);
        this.initializeConversation();
    }
    /**
     * Initialise la conversation avec le prompt système contenant le contexte du projet.
     */
    initializeConversation() {
        const systemPrompt = PromptCollection.system(this.context.getCompactContext());
        this.conversation.initializeWithSystem(systemPrompt.content);
    }
    /**
     * Pose une question à l'agent et retourne la réponse.
     * @param question La question de l'utilisateur
     * @returns La réponse de l'agent
     */
    async ask(question) {
        const loader = ora("Performing LLM request...").start();
        this.conversation.addUserMessage(question);
        const result = await this.chatService.chat({
            model: this.MODEL,
            messages: this.conversation.getMessages(),
            tools: this.registry.getToolDefinitions()
        });
        loader.succeed("LLM response received!");
        this.conversation.addAssistantMessage(result.finalMessage);
        return result.finalMessage;
    }
}
