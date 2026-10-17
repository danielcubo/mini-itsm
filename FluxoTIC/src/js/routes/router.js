// Mapeamento e Configuração de cada Rota
const rotas = {
    '/login': {
        view: 'src/views/login.html',
        layout: 'limpo',
        init: () => import('../controllers/authController.js').then(m => m.initLogin())
    },
    '/register': {
        view: 'src/views/register.html',
        layout: 'limpo',
        init: () => import('../controllers/authController.js').then(m => m.initRegister())
    },
    '/tickets': {
        view: 'src/views/ticket-list.html',
        layout: 'completo',
        tituloHeader: 'Gestão de Demandas - SIGETIC',
        init: () => import('../controllers/ticketController.js').then(m => m.initTicketList())
    },
    '/tickets/novo': {
        view: 'src/views/ticket-new.html',
        layout: 'completo',
        tituloHeader: 'Abertura de Chamado TIC',
        init: () => import('../controllers/ticketController.js').then(m => m.initTicketNovo())
    },
    '/inventory': {
        view: 'src/views/inventory.html',
        layout: 'completo',
        tituloHeader: 'Inventário Patrimonial - SIGEPAT',
        init: () => import('../controllers/ticketController.js').then(m => m.initInventory())
    }
};

export async function navegar() {
    let hash = window.location.hash.slice(1) || '/login';

    // Rota especial de Logout
    if (hash === '/logout') {
        localStorage.removeItem('usuarioLogado');
        window.location.hash = '/login';
        return;
    }

    const rota = rotas[hash] || rotas['/login'];

    try {
        // 1. Carrega o HTML da tela dentro da tag <main id="app-content">
        const resposta = await fetch(rota.view);
        if (!resposta.ok) throw new Error(`Falha ao carregar tela: ${resposta.statusText}`);
        const html = await resposta.text();
        document.getElementById('app-content').innerHTML = html;

        // 2. Ajusta cabeçalho, sidebar e nome do usuário
        ajustarLayout(rota);

        // 3. Executa o controlador JS específico da tela
        if (rota.init) {
            await rota.init();
        }
    } catch (erro) {
        console.error('Erro na navegação:', erro);
        document.getElementById('app-content').innerHTML = `
            <div class="card-painel">
                <h2>Erro ao carregar tela</h2>
                <p>${erro.message}</p>
                <a href="#/login">Voltar ao início</a>
            </div>
        `;
    }
}

// Personaliza Header, Sidebar e Nome do Usuário
function ajustarLayout(rota) {
    const header = document.getElementById('app-header');
    const sidebar = document.getElementById('app-sidebar');
    const headerTitle = document.getElementById('header-title');

    if (rota.layout === 'limpo') {
        // Tela de login e cadastro não exibem menu lateral nem cabeçalho
        if (header) header.style.display = 'none';
        if (sidebar) sidebar.style.display = 'none';
    } else {
        if (header) header.style.display = 'flex';
        if (sidebar) sidebar.style.display = 'block';

        if (rota.tituloHeader && headerTitle) {
            headerTitle.textContent = rota.tituloHeader;
        }

        // Atualiza o nome do usuário logado no topo
        atualizarUsuarioNoHeader();
    }
}

// Coloca o nome do usuário logado no topo (#header-user)
function atualizarUsuarioNoHeader() {
    const userDiv = document.getElementById('header-user');
    if (!userDiv) return;

    const usuarioSalvo = localStorage.getItem('usuarioLogado');

    if (usuarioSalvo) {
        try {
            const usuario = JSON.parse(usuarioSalvo);
            userDiv.innerHTML = `
                <div class="user-badge">
                    <span>👤 Olá, <strong>${usuario.nome || usuario.email || 'Usuário'}</strong></span>
                    <button id="btn-header-logout" class="btn-sair">Sair</button>
                </div>
            `;

            const btnLogout = document.getElementById('btn-header-logout');
            if (btnLogout) {
                btnLogout.onclick = () => {
                    localStorage.removeItem('usuarioLogado');
                    window.location.hash = '/login';
                };
            }
        } catch {
            userDiv.innerHTML = '';
        }
    } else {
        userDiv.innerHTML = '';
    }
}

export function initRouter() {
    window.addEventListener('hashchange', navegar);
    window.addEventListener('DOMContentLoaded', navegar);
}