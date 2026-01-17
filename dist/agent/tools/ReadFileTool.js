import { z } from "zod";
import * as fs from "node:fs";
import * as path from "node:path";
const parameters = z.object({
    path: z.string().describe("Le chemin relatif du fichier à lire depuis la racine du projet.")
});
/**
 * Outil permettant à l'agent de lire le contenu réel d'un fichier.
 * C'est l'outil le plus important pour le mode "Ask" car il permet de voir
 * le corps des fonctions que l'indexeur a seulement listées.
 */
export class ReadFileTool {
    name = "read_file";
    description = "Lit le contenu complet d'un fichier source pour analyser sa logique interne.";
    parameters = parameters;
    projectPath;
    constructor(projectPath) {
        this.projectPath = projectPath;
    }
    async execute(args) {
        const fullPath = path.resolve(this.projectPath, args.path);
        const fileName = path.basename(fullPath);
        console.log("Reading file " + fileName);
        const resolvedProjectPath = path.resolve(this.projectPath);
        if (!fullPath.startsWith(resolvedProjectPath)) {
            return `Erreur : Accès interdit. Le fichier doit se trouver dans le répertoire du projet.`;
        }
        if (!fs.existsSync(fullPath)) {
            return `Erreur : Le fichier '${args.path}' n'a pas été trouvé.`;
        }
        return fs.readFileSync(fullPath, "utf-8");
    }
}
