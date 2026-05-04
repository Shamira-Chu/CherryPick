const API_URL = 'http://127.0.0.1:8000/produtos';

document.addEventListener('DOMContentLoaded', carregarProdutos);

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
            mostrarFeedback("✨ Produto adicionado!");
            document.getElementById('produtoForm').reset();
            carregarProdutos();
        }
    } catch (error) {
        console.error(error);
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
        console.error(error);
    }
}

function renderizarProdutos(produtos) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = '';

    if (produtos.length === 0) {
        grid.innerHTML = `<p style="opacity:0.6;">✨ Sua prateleira está vazia</p>`;
        return;
    }

    produtos.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <span class="product-type">${p.tipo}</span>

            <h3 class="product-name">${p.nome}</h3>

            <div class="product-footer">
                <div class="rating">
                    ⭐ ${p.nota.toFixed(1)}
                </div>

                <button class="btn-details" onclick="toggleDetails(this)">
                    Ver Detalhes
                </button>
            </div>

            <div class="comment-section">
                <p class="recommend">
                    ${p.recomendaria ? '✨ Recomendado' : '❌ Não recomendo'}
                </p>

                <p class="comment-text">
                    "${p.comentario || 'Sem comentários.'}"
                </p>

                <div style="text-align:right; margin-top:10px;">
                    <button class="btn-delete" onclick="deletarProduto(${p.id})">
                        Remover
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function toggleDetails(btn) {
    const section = btn.closest('.product-card').querySelector('.comment-section');
    section.classList.toggle('active');

    btn.textContent = section.classList.contains('active')
        ? 'Fechar'
        : 'Ver Detalhes';
}

async function deletarProduto(id) {
    if (!confirm("Remover produto?")) return;

    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        mostrarFeedback("🗑️ Produto removido!");
        carregarProdutos();
    } catch (error) {
        console.error(error);
    }
}

function mostrarFeedback(msg) {
    const div = document.createElement('div');
    div.textContent = msg;

    div.style.position = 'fixed';
    div.style.bottom = '20px';
    div.style.right = '20px';
    div.style.background = '#ff007f';
    div.style.padding = '12px 20px';
    div.style.borderRadius = '10px';
    div.style.boxShadow = '0 0 15px rgba(255,0,127,0.6)';
    div.style.zIndex = '999';

    document.body.appendChild(div);

    setTimeout(() => div.remove(), 2000);
}