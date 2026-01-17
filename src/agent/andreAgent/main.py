#!/usr/bin/env python3
import sys
import json
from agent import Agent
from src.agent.andreAgent.tools import read_file_tool


def main():
    if len(sys.argv) < 3:
        sys.exit(1)

    agent = Agent(sys.argv[1], sys.argv[2], tools=[read_file_tool])

    for line in sys.stdin:
        try:
            request = json.loads(line)
            response = agent.ask(request["messages"])
            print(response, flush=True)
        except Exception as e:
            print(f"ERROR: {e}", flush=True)

if __name__ == "__main__":
    main()
