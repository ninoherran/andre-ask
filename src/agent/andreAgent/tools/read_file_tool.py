from langchain_core.tools import tool

@tool
def get_file_content(path: str) -> str:
    """Lit le contenu d'un fichier"""
    with open(path, 'r') as f:
        return f.read()