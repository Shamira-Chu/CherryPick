from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional

app = FastAPI()

# Configuração obrigatória do CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Banco de dados em memória
# Banco de dados em memória com dados iniciais (Seed Data)
db_produtos = [
    {
        "id": 1,
        "nome": "Gloss Labial Cherry Bomb",
        "tipo": "maquiagem",
        "nota": 5.0,
        "recomendaria": True,
        "comentario": "O brilho é impecável e tem um cheirinho maravilhoso de cereja fresca!"
    },
    {
        "id": 2,
        "nome": "Máscara de Hidratação Neon Pink",
        "tipo": "cabelo",
        "nota": 4.5,
        "recomendaria": True,
        "comentario": "Deixa o cabelo super macio e com um brilho espelhado incrível."
    },
    {
        "id": 3,
        "nome": "Sérum Facial Night Angel",
        "tipo": "skincare",
        "nota": 3.0,
        "recomendaria": False,
        "comentario": "A textura é um pouco colenta demais para o meu gosto, apesar de hidratar."
    },
    {
        "id": 4,
        "nome": "Óleo Capilar Shine Devil",
        "tipo": "cabelo",
        "nota": 5.0,
        "recomendaria": True,
        "comentario": "Melhor óleo que já usei! Não pesa nada nos fios e tira todo o frizz."
    }
]

# Como já temos 4 itens, o próximo ID deve ser 5
id_contador = 5

class Produto(BaseModel):
    id: Optional[int] = None # O id deve ser gerado pelo backend
    nome: str
    tipo: str
    nota: float
    recomendaria: bool
    comentario: Optional[str] = ""

@app.post("/produtos")
def criar_produto(produto: Produto):
    global id_contador
    produto.id = id_contador
    db_produtos.append(produto.dict())
    id_contador += 1
    return produto

@app.get("/produtos")
def listar_produtos(tipo: Optional[str] = Query(None)):
    if tipo:
        # Implementação do filtro via query parameter[cite: 1]
        vibe_filtrada = [p for p in db_produtos if p['tipo'].lower() == tipo.lower()]
        return vibe_filtrada
    return db_produtos

@app.get("/produtos/{produto_id}")
def buscar_produto(produto_id: int):
    for p in db_produtos:
        if p['id'] == produto_id:
            return p
    # Retorno 404 obrigatório quando o ID não existe[cite: 1]
    raise HTTPException(status_code=404, detail="Produto não encontrado na sua prateleira!")


# === Novas Rotas (Delete e Update) ===

@app.delete("/produtos/{produto_id}")
def deletar_produto(produto_id: int):
    """
    Remove um produto da prateleira pelo ID.
    Retorna 200 OK com a mensagem "Produto removido com sucesso!" ou 404 se não existir.
    """
    for i, produto in enumerate(db_produtos):
        if produto['id'] == produto_id:
            db_produtos.pop(i) # Remove o item da lista
            return {"message": "Produto removido com sucesso!"}
    
    # Se o loop terminar sem encontrar, o produto não existe
    raise HTTPException(status_code=404, detail="Produto não encontrado na sua prateleira!")

@app.put("/produtos/{produto_id}")
def atualizar_produto(produto_id: int, produto_atualizado: Produto):
    """
    Atualiza completamente um produto existente pelo ID.
    Retorna o produto atualizado com o 200 OK ou 404 se não existir.
    """
    for i, produto in enumerate(db_produtos):
        if produto['id'] == produto_id:
            # Atualiza todos os campos do produto na posição 'i'
            db_produtos[i] = produto_atualizado.dict()
            db_produtos[i]['id'] = produto_id # Garante que o ID não seja alterado acidentalmente
            return db_produtos[i]
            
    raise HTTPException(status_code=404, detail="Produto não encontrado na sua prateleira!")