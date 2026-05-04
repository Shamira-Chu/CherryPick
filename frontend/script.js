const API_URL = 'http://127.0.0.1:8000/produtos';

// Carregar produtos ao abrir a página
document.addEventListener('DOMContentLoaded', carregarProdutos);

// Escutar o formulário
document.getElementById('produtoForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const novoProduto = {
        nome: document.getElementById('nome').value,
        tipo: document.getElementById('tipo').value,
        nota: parseFloat(document.getElementById('nota').value),
        recomendaria: document.getElementById('recomendaria').value === 'true',
        comentario: document.getElementById('comentario').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(novoProduto)
        });

        if (response.ok) {
            document.getElementById('produtoForm').reset();
            carregarProdutos();
        }
    } catch (error) {
        console.error('Erro ao adicionar produto:', error);
    }
});

async function carregarProdutos() {
    const filtro = document.getElementById('filtroTipo').value;
    const url = filtro ? `${API_URL}?tipo=${filtro}` : API_URL;
    
    try {
        const response = await fetch(url);
        const produtos = await response.json();
        renderizarProdutos(produtos);
    } catch (error) {
        console.error('Erro ao carregar produtos:', error);
    }
}

function renderizarProdutos(produtos) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    produtos.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <span class="product-type">${p.tipo}</span>
            <h3 class="product-name">${p.nome}</h3>
            <div class="product-footer">
                <div class="rating">
                    <span>⭐</span> ${p.nota.toFixed(1)}
                </div>
                <button class="btn-details" onclick="toggleDetails(this)">Ver Detalhes</button>
            </div>
            <div class="comment-section">
                <p class="recommend" style="margin-bottom: 10px;">
                    ${p.recomendaria ? '✨ Recomendado' : '❌ Não recomendo'}
                </p>
                <p class="comment-text">"${p.comentario || 'Sem comentários adicionados.'}"</p>
                <div style="margin-top: 15px; text-align: right;">
                    <button class="btn-delete" onclick="deletarProduto(${p.id})">Remover</button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function toggleDetails(button) {
    const card = button.closest('.product-card');
    const commentSection = card.querySelector('.comment-section');
    const isActive = commentSection.classList.contains('active');
    
    // Fecha outros se quiser (opcional)
    // document.querySelectorAll('.comment-section').forEach(s => s.classList.remove('active'));
    
    if (isActive) {
        commentSection.classList.remove('active');
        button.textContent = 'Ver Detalhes';
    } else {
        commentSection.classList.add('active');
        button.textContent = 'Fechar';
    }
}

async function deletarProduto(id) {
    if (!confirm('Deseja remover este produto da prateleira?')) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            carregarProdutos();
        }
    } catch (error) {
        console.error('Erro ao deletar produto:', error);
    }
}
