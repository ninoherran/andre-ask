#!/usr/bin/env python3

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from langchain_core.messages import HumanMessage, AIMessage, SystemMessage
from langchain_core.tools import tool
from pydantic import BaseModel

from agent import NoneAgent, Agent


@tool
def get_file_content(path: str) -> str:
    """Lit le contenu d'un fichier"""
    print(path)
    with open(path, 'r') as f:
        return f.read()


class Message(BaseModel):
    role: str
    content: str


class InitRequest(BaseModel):
    model: str
    system_prompt: str


class Messages(BaseModel):
    messages: list[Message]


app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

agent = NoneAgent()


def convert_messages(messages: list[Message]):
    """Convertit vos Message en messages LangChain"""
    result = []
    for msg in messages:
        if msg.role == "user":
            result.append(HumanMessage(content=msg.content))
        elif msg.role == "assistant":
            result.append(AIMessage(content=msg.content))
        elif msg.role == "system":
            result.append(SystemMessage(content=msg.content))
    return result


@app.get("/check")
def check():
    return {"started": True}


@app.post("/agent/init")
async def init(req: InitRequest):
    global agent
    agent = Agent(
        model_name=req.model,
        system_prompt=req.system_prompt,
        tools=[get_file_content]
    )
    return {"status": "initialized"}


@app.post("/agent/invoke")
async def invoke(data: Messages):
    messages = convert_messages(data.messages)
    response = agent.ask(messages)
    return response


def run_server():
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=3010, log_level="error")


if __name__ == "__main__":
    run_server()
