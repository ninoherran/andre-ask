import {ChildProcess, spawn} from "child_process";
import path from "node:path";
import {fileURLToPath} from "node:url";
import ora from "ora";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class PythonAgentAPI {
    private process: ChildProcess;

    constructor() {
        const absoluteScriptPath = path.resolve(__dirname, "./main.py");
        this.process = spawn("python3", [absoluteScriptPath], {stdio: "inherit", detached: false});

        const cleanup = () => {
            this.process.kill();
            process.exit(0);
        };

        process.once("SIGINT", cleanup);
        process.once("SIGTERM", cleanup);
        process.once("exit", cleanup);
        process.on("uncaughtException", cleanup);
        process.on("unhandledRejection", cleanup);

    }

    async waitStart(): Promise<void> {
        const loader = ora("Starting agent API...").start();
        await this.waitXSeconds(2);

        for (let i = 0; i < 100; i++) {
            try {
                await fetch("http://127.0.0.1:3010/check", {method: "GET"});
                loader.succeed("Agent API started!");
                return;
            } catch {
                await this.waitXSeconds(1);
            }
        }

        loader.fail("Agent API failed to start");
        throw new Error("Timeout");
    }

    stop() {
        if (this.process && !this.process.killed) {
            this.process.kill();
        }
    }

    private waitXSeconds(secondsToWait: number = 1): Promise<void> {
        return new Promise(r => setTimeout(r, secondsToWait * 1000));
    }
}