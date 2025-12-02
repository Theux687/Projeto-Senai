from fastapi import FastAPI

app = FastAPI()

@app.get("/rastreio/{codigo}")
def rastrear(codigo: str):
    return {
        "codigo": codigo,
        "status": "Objeto em trânsito",
        "ultima_atualizacao": "2025-01-18 14:30",
        "eventos": [
            {"local": "Centro de Distribuição - RJ", "data": "2025-01-17", "status": "Objeto recebido"},
            {"local": "Unidade de Tratamento - RJ", "data": "2025-01-18", "status": "Em trânsito para unidade final"}
        ]
    }
