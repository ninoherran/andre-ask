"""Agent Ollama."""
from langchain.agents import create_agent
from langchain_ollama import ChatOllama


class Agent:
    def __init__(self, model_name: str, system_prompt: str, tools: list):
        llm = ChatOllama(model=model_name, temperature=0.2)
        self.graph = create_agent(llm, tools, system_prompt=system_prompt)

    def ask(self, messages: list) -> str:
        result = self.graph.invoke({"messages": messages})
        return result["messages"][-1].content


class NoneAgent(Agent):

    def __init__(self):
        self.isInit = False

    def ask(self, messages: list) -> str:
        raise Exception("Agent not initialized")
