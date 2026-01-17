import ollama from "ollama";
/**
 * Responsabilité unique: abstraire la communication avec l'API Ollama.
 * Gère la boucle de conversation incluant les appels de tools.
 */
export class OllamaChatService {
    toolExtractor;
    toolExecutor;
    constructor(toolExtractor, toolExecutor) {
        this.toolExtractor = toolExtractor;
        this.toolExecutor = toolExecutor;
    }
    /**
     * Effectue une conversation complète avec Ollama, gérant automatiquement
     * la boucle d'appels de tools jusqu'à obtenir une réponse finale.
     *
     * @param request Configuration de la requête
     * @returns Le résultat de la conversation avec l'historique complet
     */
    async chat(request) {
        const conversationHistory = [...request.messages];
        while (true) {
            const response = await this.sendChatRequest(request.model, conversationHistory, request.tools);
            conversationHistory.push(response.message);
            const toolCalls = this.toolExtractor.extract(response.message);
            if (this.isConversationComplete(toolCalls)) {
                return {
                    finalMessage: response.message.content,
                    conversationHistory
                };
            }
            const toolResults = await this.toolExecutor.executeMany(toolCalls);
            conversationHistory.push(...toolResults);
        }
    }
    /**
     * Envoie une requête de chat à Ollama.
     */
    async sendChatRequest(model, messages, tools) {
        return ollama.chat({
            stream: false,
            model,
            messages,
            tools
        });
    }
    /**
     * Détermine si la conversation est terminée (pas de tools à appeler).
     */
    isConversationComplete(toolCalls) {
        return toolCalls.length === 0;
    }
}
