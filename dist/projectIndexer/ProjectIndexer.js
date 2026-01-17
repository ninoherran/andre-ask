import { globSync } from "glob";
import { TypescriptFileParser } from "./parser/TypescriptFileParser.ts";
import * as path from "node:path";
import { Project } from "ts-morph";
import ora from "ora";
import * as fs from "node:fs";
export class ProjectIndexer {
    filePaths;
    projectPath;
    constructor(projectPath) {
        this.projectPath = projectPath;
        this.filePaths = globSync(`${projectPath}/**/*.{ts,js,jsx,tsx}`, { ignore: ['**/node_modules/**', "**/dist/**", "**/build/**"] });
    }
    index() {
        const loader = ora("Indexing project...").start();
        const projectMap = {};
        const project = new Project({ compilerOptions: { allowJs: true } });
        project.addSourceFilesAtPaths(this.filePaths);
        for (const sourceFile of project.getSourceFiles()) {
            try {
                const symbols = new TypescriptFileParser(sourceFile).parse();
                const relativePath = path.relative(this.projectPath, sourceFile.getFilePath());
                projectMap[relativePath] = symbols;
            }
            catch (e) {
                console.error(`Failed to parse ${sourceFile.getFilePath()}:`, e);
            }
        }
        this.saveProjectMap(projectMap);
        loader.succeed("Project indexed!");
        return projectMap;
    }
    saveProjectMap(projectMap) {
        const outputDir = path.join(this.projectPath, ".andre");
        if (!fs.existsSync(outputDir))
            fs.mkdirSync(outputDir, { recursive: true });
        fs.writeFileSync(path.join(outputDir, "projectMap.json"), JSON.stringify(projectMap, null, 2));
    }
}
