import {globSync} from "glob";
import {FileInfo} from "../types/FileInfo";
import {Project} from "ts-morph";

export abstract class ProjectIndexer {
    private filesPaths: string[];
    private project: Project;

    protected constructor(projectPath: string) {}
}