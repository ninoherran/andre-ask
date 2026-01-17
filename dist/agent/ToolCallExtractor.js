/**
 * Responsabilité unique: extraire les appels de tools depuis les messages Ollama.
 * Gère deux formats:
 * 1. Format natif Ollama (tool_calls dans le message)
 * 2. Format fallback (JSON dans le contenu du message)
 */
export class ToolCallExtractor {
    /**
     * Extrait les appels de tools depuis un message Ollama.
     * @param message Le message retourné par Ollama
     * @returns Liste des appels de tools extraits
     */
    extract(message) {
        if (this.hasNativeToolCalls(message)) {
            return this.extractFromNativeFormat(message);
        }
        return this.extractFromMessageContent(message.content);
    }
    /**
     * Vérifie si le message contient des tool_calls natifs Ollama.
     */
    hasNativeToolCalls(message) {
        return Boolean(message.tool_calls && message.tool_calls.length > 0);
    }
    /**
     * Extrait les tool_calls depuis le format natif Ollama.
     */
    extractFromNativeFormat(message) {
        if (!message.tool_calls) {
            return [];
        }
        return message.tool_calls.map(toolCall => ({
            name: toolCall.function.name,
            arguments: toolCall.function.arguments || {}
        }));
    }
    /**
     * Extrait les tool_calls depuis le contenu textuel du message (fallback).
     * Recherche un objet JSON avec une propriété "name".
     */
    extractFromMessageContent(content) {
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (!jsonMatch) {
            return [];
        }
        try {
            const parsed = JSON.parse(jsonMatch[0]);
            if (this.isValidToolCall(parsed)) {
                return [{
                        name: parsed.name,
                        arguments: parsed.parameters || parsed.arguments || {}
                    }];
            }
        }
        catch (error) {
            console.error("Échec du parsing du tool call depuis le message:", error);
        }
        return [];
    }
    /**
     * Vérifie si l'objet parsé est un appel de tool valide.
     */
    isValidToolCall(obj) {
        return obj && typeof obj === 'object' && typeof obj.name === 'string';
    }
}
