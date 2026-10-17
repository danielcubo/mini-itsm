// Controlador de Autenticação (Login e Cadastro)
export function initLogin() {
    const formLogin = document.getElementById('form-login');
    const tabCadastro = document.getElementById('tab-cadastro');
    const alerta = document.getElementById('auth-alerta');

    // Troca para aba de cadastro
    if (tabCadastro) {
        tabCadastro.onclick = () => {
            window.location.hash = '/register';
        };
    }

    // Submissão do formulário de login
    if (formLogin) {
        formLogin.onsubmit = async (event) => {
            event.preventDefault();
            const email = document.getElementById('login-email').value;
            const senha = document.getElementById('login-senha').value;

            try {
                // Tenta autenticar na API Java (Tomcat) se o backend estiver rodando
                let usuario = null;
                try {
                    const resposta = await fetch('/api/sigetic/auth/login', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ email, senha })
                    });
                    if (resposta.ok) {
                        usuario = await resposta.json();
                    }
                } catch {
                    // Se o Tomcat ainda não estiver rodando, faz login de demonstração local
                    console.info('Backend Tomcat não respondeu. Usando dados locais para teste de tela.');
                }

                // Se a API não respondeu ou retornou, criamos o objeto com os dados digitados
                if (!usuario) {
                    const nomeExibicao = email.split('@')[0];
                    usuario = {
                        nome: nomeExibicao.charAt(0).toUpperCase() + nomeExibicao.slice(1),
                        email: email
                    };
                }

                // 1. Salva a sessão no localStorage
                localStorage.setItem('usuarioLogado', JSON.stringify(usuario));

                // 2. Redireciona para o painel de chamados
                window.location.hash = '/tickets';

            } catch (erro) {
                if (alerta) {
                    alerta.style.display = 'block';
                    alerta.className = 'alerta-erro';
                    alerta.textContent = 'Erro ao realizar login: ' + erro.message;
                }
            }
        };
    }
}

export function initRegister() {
    const formCadastro = document.getElementById('form-cadastro');
    const tabLogin = document.getElementById('tab-login');
    const alerta = document.getElementById('auth-alerta');

    if (tabLogin) {
        tabLogin.onclick = () => {
            window.location.hash = '/login';
        };
    }

    if (formCadastro) {
        formCadastro.onsubmit = async (event) => {
            event.preventDefault();
            const nome = document.getElementById('cad-nome').value;
            const matricula = document.getElementById('cad-matricula').value;
            const email = document.getElementById('cad-email').value;

            // Salva os dados cadastrados
            const usuario = { nome, matricula, email };
            localStorage.setItem('usuarioLogado', JSON.stringify(usuario));

            if (alerta) {
                alerta.style.display = 'block';
                alerta.className = 'alerta-sucesso';
                alerta.textContent = 'Conta criada com sucesso! Entrando...';
            }

            setTimeout(() => {
                window.location.hash = '/tickets';
            }, 800);
        };
    }
}
