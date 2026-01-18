import type {Message} from "../types/Message.ts";

export class ConversationManager {
    private messages: Message[] = [];

    public addUserMessage(content: string): void {
        this.messages.push({role: "user", content: content});
    }

    public addAssistantMessage(content: string): void {
        this.messages.push({role: "assistant", content: content});
    }

    public getMessages(): Message[] {
        return [...this.messages];
    }
}
