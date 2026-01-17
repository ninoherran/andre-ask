import {ChildProcess, spawn} from "child_process";
import readline from "readline";

export class PythonAgentProcess {
    private process: ChildProcess;
    private reader: readline.Interface;

    constructor(scriptPath: string, model: string, systemPrompt: string) {
        this.process = spawn("python3", [scriptPath, model, systemPrompt]);
        this.reader = readline.createInterface({input: this.process.stdout!});
    }

    send(data: object): void {
        this.process.stdin!.write(JSON.stringify(data) + "\n");
    }

    readResponse(): Promise<string> {
        return new Promise((resolve) => {
            this.reader.once("line", resolve);
        });
    }

    close(): void {
        this.reader.close();
        this.process.kill();
    }
}