// Base de dados dos produtos
const produtos = [
    {
        id: 1,
        nome: 'Maracujá',
        categoria: 'tortas',
        descricao: 'Irresistível torta com cremoso creme de maracujá, mousse de chocolate com base de biscoito amanteigado de chocolate e coroada com uma deliciosa geleia de maracujá.',
        preco: 75.0,
        emoji: '🍰',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.32.40.jpeg',
        detalhes: ''
    },
    {
        id: 3,
        nome: 'Pink',
        categoria: 'tortas',
        descricao: 'Base crocante de biscoito amanteigado, coberta por um mousse de morango delicado com pedacinhos de frutas vermelhas',
        preco: 85.0,
        emoji: '🍓',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.00.13.jpeg',
        detalhes: ''
    },
    {
        id: 4,
        nome: 'Ninho com nutella ',
        categoria: 'tortas',
        descricao: 'Base biscoito amanteigado de chocolate, suave creme mousse de ninho, recheado com nutella e uma generosa cobertura de nutella.',
        preco: 3.5,
        emoji: '🍫',
        imagem: '../img/WhatsApp Image 2025-11-27 at 01.09.26.jpeg',
        detalhes: ''
    },
    {
        id: 5,
        nome: 'Torta Banoffee',
        categoria: 'tortas',
        descricao: 'Base crocante, doce de leite, bananas frescas e uma capa irresistível de chantilly, adicionamos ainda mais encanto com canela polvilhada.',
        preco: 80.0,
        emoji: '🍌',
        imagem: '../img/WhatsApp Image 2025-12-08 at 18.58.43.jpeg',
        detalhes: ''
    },
    {
        id: 6,
        nome: 'Limao Pie',
        categoria: 'tortas',
        descricao: 'Deliciosa torta de limão com base de biscoito amanteigado, mousse de limão, finalizada com merengue flambado.',
        preco: 4.0,
        emoji: '🍋‍🟩',
        imagem: '../img/WhatsApp Image 2025-12-08 at 19.17.36.jpeg',
        detalhes: ''
    },
    {
        id: 7,
        nome: 'Triplo Chocolate',
        categoria: 'tortas',
        descricao: 'Deliciosa combinação de três camadas de mousse: chocolate meio amargo, chocolate ao leite e chocolate branco. ',
        preco: 79.9,
        emoji: '🍫',
        imagem: '../img/WhatsApp Image 2025-11-29 at 11.03.40.jpeg',
        detalhes: ''
    },
   
    {
        id: 9,
        nome: 'Ferrero Rocher',
        categoria: 'tortas',
        descricao: 'Base de biscoito amanteigado de chocolate recheada com nossa mousse de avelã coberta com ganache de chocolate belga e amendoim torrado. Perfeita para amantes de ferreiro rocher.',
        preco: 88.0,
        emoji: '🫐',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.32.14.jpeg',
        detalhes: 'Mousse de avelã com pedaços crocantes e cobertura de ganache.'
    },
    
    {
        id: 11,
        nome: 'Red Velvet',
        categoria: 'tortas',
        descricao: 'Deliciosa torta Red Velvet, com base de biscoito amanteigado, mousse de cream cheese e finalizado com uma deliciosa geleia de morango.',
        preco: 82.0,
        emoji: '🌰',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.32.42.jpeg',
        detalhes: ''
    },
    
    {
        id: 13,
        nome: 'Torta de Oreo',
        categoria: 'tortas',
        descricao: 'Base biscoito oreo, creme mousse de oreo, mousse de chocolate coberto com nossa deliciosa ganache de chocolate belga.',
        preco: 76.0,
        emoji: '🍪',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.00.12.jpeg',
        detalhes: ''
    },
    {
        id: 14,
        nome: 'Pistache dubai',
        categoria: 'tortas',
        descricao: 'Base crocante, delicado mousse de pistache, com uma camada de pasta pura de pistache, finalizada com ganache de chocolate branco e pistaches triturados para decorar.',
        preco: 76.0,
        emoji: '🌰',
        imagem: '../img/WhatsApp Image 2025-11-28 at 14.32.15.jpeg',
        detalhes: ''
    },
];

let categoriaAtual = 'tortas';

document.addEventListener('DOMContentLoaded', () => {
    renderizarProdutos();
    setupFiltros();
    setupModal();
    setupSmoothScroll();
});

function renderizarProdutos() {
    const grid = document.getElementById('produtos-grid');
    if (!grid) return;

    grid.innerHTML = '';
    const produtosFiltrados = produtos.filter((p) => p.categoria === categoriaAtual);

    produtosFiltrados.forEach((produto, index) => {
        const card = criarCardProduto(produto);
        card.style.animationDelay = `${index * 0.05}s`;
        grid.appendChild(card);
    });
}

function criarCardProduto(produto) {
    const card = document.createElement('div');
    card.className = 'produto-card fade-in';

    card.innerHTML = `
        <div class="produto-img">
            <img src="${encodeURI(produto.imagem)}" alt="${produto.nome}" loading="lazy">
            <span class="produto-categoria">${capitalizar(produto.categoria)}</span>
        </div>
        <div class="produto-info">
            <h3 class="produto-nome">${produto.nome}</h3>
        </div>
    `;

    card.addEventListener('click', () => abrirModal(produto));

    const img = card.querySelector('.produto-img img');
    img.addEventListener('error', () => {
        img.replaceWith(criarPlaceholderImagem());
    });

    return card;
}

function setupFiltros() {
    const botoes = document.querySelectorAll('.filtro-btn');
    botoes.forEach((btn) => {
        btn.addEventListener('click', () => {
            botoes.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            categoriaAtual = btn.dataset.categoria;
            renderizarProdutos();
        });
    });
}

function setupModal() {
    const modal = document.getElementById('modal-produto');
    const close = modal?.querySelector('.close');
    if (!modal || !close) return;

    close.addEventListener('click', fecharModal);
    modal.addEventListener('click', (event) => {
        if (event.target === modal) fecharModal();
    });
    document.addEventListener('keyup', (event) => {
        if (event.key === 'Escape') fecharModal();
    });
}

function abrirModal(produto) {
    const modal = document.getElementById('modal-produto');
    const body = document.getElementById('modal-body');
    if (!modal || !body) return;

    body.innerHTML = `
        <div style="text-align: center;">
            <div style="margin-bottom: 16px;">
                <img src="${encodeURI(produto.imagem)}" alt="${produto.nome}" 
                     style="max-width: 100%; height: auto; border-radius: 14px; max-height: 320px; object-fit: cover; box-shadow: 0 12px 32px rgba(233, 64, 122, 0.25);" 
                     onerror="this.outerHTML='<div style=\"padding: 60px 0; color: #6b5c70;\">Foto em breve</div>'">
            </div>
            <span class="produto-categoria">${capitalizar(produto.categoria)}</span>
            <h2 style="font-family: 'Playfair Display', serif; font-size: 28px; margin: 14px 0 6px; color: var(--primary);">
                ${produto.nome}
            </h2>
            <p style="color: #6b5c70; font-size: 15px; margin-bottom: 10px;">
                ${produto.descricao}
            </p>
            <p style="color: #2a1a2f; font-size: 14px; line-height: 1.7; margin-bottom: 20px;">
                ${produto.detalhes}
            </p>
            <button class="btn-primary" onclick="fazerPedido(${produto.id})" style="width: 100%; padding: 15px; font-size: 16px;">
                Comprar pelo WhatsApp 
            </button>
        </div>
    `;

    modal.style.display = 'block';
}

function fecharModal() {
    const modal = document.getElementById('modal-produto');
    if (modal) modal.style.display = 'none';
}

function fazerPedido(id) {
    const produto = produtos.find((p) => p.id === id);
    if (!produto) return;

    const mensagem = `Olá! Gostaria de encomendar:\n\n*${produto.nome}*\n${produto.descricao}`;
    const whatsapp = `https://wa.me/message/CJKMG2EV26JKJ1?text=${encodeURIComponent(mensagem)}`;
    window.open(whatsapp, '_blank');
}

function capitalizar(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            event.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function criarPlaceholderImagem() {
    const placeholder = document.createElement('div');
    placeholder.style.width = '100%';
    placeholder.style.height = '100%';
    placeholder.style.display = 'grid';
    placeholder.style.placeItems = 'center';
    placeholder.style.background = 'linear-gradient(135deg, #fff3fa 0%, #ffe5f2 100%)';
    placeholder.style.color = '#c4a8b8';
    placeholder.style.fontWeight = '700';
    placeholder.textContent = 'Foto em breve';
    return placeholder;
}
