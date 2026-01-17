/**
 * Responsabilité unique: gérer l'historique de la conversation.
 * Maintient la liste des messages échangés avec le LLM.
 */
export class ConversationManager {
    messages = [];
    /**
     * Initialise la conversation avec un message système.
     * @param systemContent Le contenu du message système (contexte, instructions)
     */
    initializeWithSystem(systemContent) {
        this.messages = [{
                role: "system",
                content: systemContent
            }];
    }
    /**
     * Ajoute un message utilisateur à l'historique.
     * @param content Le contenu du message utilisateur
     */
    addUserMessage(content) {
        this.messages.push({
            role: "user",
            content
        });
    }
    /**
     * Ajoute un message assistant à l'historique.
     * @param content Le contenu de la réponse de l'assistant
     */
    addAssistantMessage(content) {
        this.messages.push({
            role: "assistant",
            content
        });
    }
    /**
     * Retourne une copie de l'historique complet des messages.
     * @returns Copie de la liste des messages
     */
    getMessages() {
        return [...this.messages];
    }
    /**
     * Retourne le nombre de messages dans l'historique.
     */
    getMessageCount() {
        return this.messages.length;
    }
    /**
     * Réinitialise l'historique (utile pour démarrer une nouvelle conversation).
     */
    clear() {
        this.messages = [];
    }
}
