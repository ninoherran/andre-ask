import {globSync} from "glob";
import {TypescriptFileParser} from "./parser/TypescriptFileParser.ts";
import {ProjectMap} from "../types/SymbolInfo.ts";
import * as path from "node:path";
import {Project} from "ts-morph";
import ora from "ora";
import * as fs from "node:fs";

export class ProjectIndexer {
    private filePaths: string[];
    private projectPath: string;

    constructor(projectPath: string) {
        this.projectPath = projectPath;
        this.filePaths = globSync(`${projectPath}/**/*.{ts,js,jsx,tsx}`, {ignore: ['**/node_modules/**', "**/dist/**", "**/build/**"]});
    }

    public index(): ProjectMap {
        const loader = ora("Indexing project... \n").start();

        const projectMap: ProjectMap = new ProjectMap();
        const project = new Project({compilerOptions: {allowJs: true}});
        project.addSourceFilesAtPaths(this.filePaths);

        for (const sourceFile of project.getSourceFiles()) {
            try {
                const symbols = new TypescriptFileParser(sourceFile).parse();
                const relativePath = path.relative(this.projectPath, sourceFile.getFilePath());
                projectMap.addFile(relativePath, symbols);
            } catch (e) {
                console.error(`Failed to parse ${sourceFile.getFilePath()}:`, e);
            }
        }

        loader.succeed("Project indexed!");
        return projectMap;
    }
}