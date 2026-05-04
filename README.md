# 🍒 CherryPick | Beauty Review API

> **FIAP Checkpoint 02** - Desenvolvimento de Aplicações com FastAPI e JavaScript.
> Uma plataforma de curadoria e review de produtos de beleza com estética *Cyber-Cherry*.

---

## 👥 Integrantes do Time
*   **Denise Shamira Chuquimia** | RM: 563714
*   **Guilherme Naoki Hirayama** | RM: 563727
*   **Tandara Sartore Perez de Azevedo** | RM: 566455

---

## 📖 Sobre o Projeto
O **CherryPick** é um ecossistema digital para entusiastas de beleza. Ele permite que o usuário gerencie sua própria "prateleira" de produtos, registrando notas, recomendações e comentários detalhados sobre itens de skincare, cabelo e maquiagem.

### Principais Funcionalidades
- **✨ Cadastro de Reviews**: Adicione produtos com nome, tipo, nota e recomendação.
- **💬 Comentários Detalhados**: Sistema de "Ver Detalhes" para ler as impressões sobre o produto.
- **🔍 Filtro Dinâmico**: Filtre sua prateleira por categorias (Ex: Ver apenas 'Cabelo').
- **🗑️ Gestão de Itens**: Remova produtos da sua lista de forma intuitiva.
- **🌙 Interface Premium**: Design em Dark Mode com estética neon e animações suaves.

---

## 🛠️ Stack Técnica
- **Backend:** Python 3.10+ & FastAPI (Arquitetura REST)
- **Frontend:** HTML5, CSS3 (Modern Flexbox/Grid) e JavaScript Vanilla.
- **Integração:** Fetch API para comunicação assíncrona.
- **Servidor:** Uvicorn com Hot Reload.

---

## 📂 Estrutura de Pastas
```text
/
├── backend/
│   └── main.py       # API, Modelos Pydantic e Lógica de Negócio
└── frontend/
    ├── index.html    # Estrutura da Interface
    ├── style.css     # Identidade Visual e Animações
    └── script.js     # Lógica de Integração e Manipulação do DOM
```

---

## 🤖 Uso de Inteligência Artificial no Desenvolvimento

A IA foi utilizada como um "Pair Programmer" e consultor de design para acelerar a entrega e garantir as melhores práticas:

> ### 🎨 01. Conceito e Identidade Visual
> **Prompt:** *"Vou desenvolver um checkpoint da FIAP e o tema é livre. Pensei em algo sobre teste de produtos de beleza. Me sugira nomes criativos e uma paleta de cores que fuja do corporativo tradicional, seguindo uma estética mais Y2K ou Cyber-Cherry."*
>
> **Resultado:** Definição do nome **CherryPick** e da paleta Dark com Neon Pink.

> ### ⚙️ 02. Lógica de Filtragem e Tipagem
> **Prompt:** *"No meu backend FastAPI, quando tento filtrar por uma categoria usando a URL /produtos/skincare, o sistema retorna um erro de int_parsing. Como posso ajustar as rotas para que o sistema diferencie uma busca por ID de um filtro por tipo?"*
>
> **Resultado:** Implementação de Query Parameters para filtros, evitando conflitos com IDs de rota.

> ### 🧪 03. Integração Frontend-Backend (CORS)
> **Prompt:** *"Crie um script de teste simples em JavaScript que use a Fetch API para validar se o CORS está liberado e se os endpoints de POST e GET estão respondendo corretamente."*
>
> **Resultado:** Configuração correta do Middleware de CORS no FastAPI para permitir a comunicação local.

> ### 📦 04. Melhoria de UX com Seed Data
> **Prompt:** *"Como posso deixar alguns produtos de beleza já cadastrados na memória do FastAPI para que o frontend não apareça vazio na primeira execução?"*
>
> **Resultado:** Implementação de um banco de dados em memória populado inicialmente para demonstração.

---

## 🚀 Como Executar o Projeto

### 1. Iniciar o Backend
```bash
cd backend
python -m uvicorn main:app --reload
```
A API estará disponível em: `http://127.0.0.1:8000`

### 2. Iniciar o Frontend
Basta abrir o arquivo `frontend/index.html` no seu navegador ou, caso prefira rodar via servidor local:
```bash
cd frontend
python -m http.server 3000
```
Acesse em: `http://localhost:3000`

---

## 📡 Endpoints da API (Resumo)
- `GET /produtos` - Lista todos os produtos (aceita filtro `?tipo=`).
- `POST /produtos` - Cadastra um novo review.
- `DELETE /produtos/{id}` - Remove um produto pelo ID.
- `PUT /produtos/{id}` - Atualiza um produto existente.