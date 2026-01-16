import {Project} from "ts-morph";
import {globSync} from "glob";

export class TypeScriptIndexer {
    private filesPaths: string[];
    private project: Project;

    constructor(projectPath: string) {
        this.filesPaths = globSync(`${projectPath}/**/*.{ts,json}`, {ignore: ['node_modules', "dist", "build"]});
        this.project = new Project({tsConfigFilePath: this.getTsConfigFile()});
        this.project.addSourceFilesAtPaths(this.filesPaths);
    }

    parse(){
        let symbols: Symbol[] = [];
        this.project.getSourceFiles().forEach(file => {})
    }

    private getTsConfigFile() {
        const tsConfig = this.filesPaths.find(file => file.endsWith("tsconfig.json"));

        if (!tsConfig)
            throw new Error("No tsconfig.json found in project.");

        return tsConfig;
    }
}