/**
 * Responsabilité unique: exécuter les tools et formater les résultats pour Ollama.
 * Fait le pont entre les ToolCall extraits et le ToolRegistry.
 */
export class ToolExecutor {
    registry;
    constructor(registry) {
        this.registry = registry;
    }
    /**
     * Exécute un seul tool et retourne le résultat formaté.
     * @param toolCall L'appel de tool à exécuter
     * @returns Le résultat formaté pour Ollama
     */
    async executeOne(toolCall) {
        const content = await this.registry.callTool(toolCall.name, toolCall.arguments);
        return {
            role: "tool",
            content
        };
    }
    /**
     * Exécute plusieurs tools en parallèle et retourne les résultats formatés.
     * @param toolCalls Liste des appels de tools à exécuter
     * @returns Liste des résultats formatés pour Ollama
     */
    async executeMany(toolCalls) {
        return Promise.all(toolCalls.map(toolCall => this.executeOne(toolCall)));
    }
}
