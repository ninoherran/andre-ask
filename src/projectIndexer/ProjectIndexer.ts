import {globSync} from "glob";
import {TypescriptFileParser} from "./parser/TypescriptFileParser.ts";
import {ProjectMap} from "../types/SymbolInfo.ts";
import * as fs from "node:fs";
import * as path from "node:path";
import {Project} from "ts-morph";

export class ProjectIndexer {
    private filePaths: string[];
    private projectPath: string;

    constructor(projectPath: string) {
        this.projectPath = projectPath;
        this.filePaths = globSync(`${projectPath}/**/*.{ts,js,jsx,tsx}`, {ignore: ['**/node_modules/**', "**/dist/**", "**/build/**"]});
    }

    public index(): ProjectMap {
        const projectMap: ProjectMap = {};
        const project = new Project({compilerOptions: {allowJs: true}});
        project.addSourceFilesAtPaths(this.filePaths);

        for (const sourceFile of project.getSourceFiles()) {
            try {
                const symbols = new TypescriptFileParser(sourceFile).parse();
                const relativePath = path.relative(this.projectPath, sourceFile.getFilePath());
                projectMap[relativePath] = symbols;
            } catch (e) {
                console.error(`Failed to parse ${sourceFile.getFilePath()}:`, e);
            }
        }

        this.saveMap(projectMap);
        return projectMap;
    }

    private saveMap(map: ProjectMap) {
        const outputDir = path.join(this.projectPath, ".andre");
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, {recursive: true});
        }
        fs.writeFileSync(
            path.join(outputDir, "projectMap.json"),
            JSON.stringify(map, null, 2)
        );
    }
}