import {AIMessage, BaseMessage, HumanMessage} from "@langchain/core/messages";

export class ConversationManager {
    private messages: BaseMessage[] = [];

    public addUserMessage(content: string): void {
        this.messages.push(new HumanMessage(content));
    }

    public addAssistantMessage(content: string): void {
        this.messages.push(new AIMessage(content));
    }

    public getMessages(): BaseMessage[] {
        return [...this.messages];
    }
}
