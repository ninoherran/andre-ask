import {Symbol} from "../../types/Symbol";

export interface Parser {

    parse(filePath: string, fileContent: string): Symbol[];
}

