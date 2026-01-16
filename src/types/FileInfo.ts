import {Parser} from "../projectIndexer/parser/Parser";
import {readFileSync} from "node:fs";
import {TypescriptParser} from "../projectIndexer/parser/TypescriptParser";
import {NoneParser} from "../projectIndexer/parser/NoneParser";

export class FileInfo {
    filePath: string;
    content: string;
    parser: Parser;

    constructor(filePath: string) {
        this.filePath = filePath;
        this.content = readFileSync(filePath, "utf-8");
        this.parser = this.loadParser();
    }

    loadParser(): Parser {
        if (this.filePath.endsWith(".ts"))
            return new TypescriptParser();

        return new NoneParser();
    }
}