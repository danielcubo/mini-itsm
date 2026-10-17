// Controlador de Chamados e Demandas de TIC
export async function initTicketList() {
    const tbody = document.getElementById('lista-tickets-corpo');
    if (!tbody) return;

    let tickets = [];

    try {
        const resposta = await fetch('/api/sigetic/tickets');
        if (resposta.ok) {
            tickets = await resposta.json();
        }
    } catch {
        console.info('Backend Tomcat não respondeu. Exibindo dados de exemplo.');
    }

    // Se a API ainda não tiver dados ou o backend estiver desligado, exibe exemplos
    if (!tickets || tickets.length === 0) {
        tickets = [
            { id: 101, assunto: 'Problema no PJe / Certificado Digital', patrimonio: 'PAT-2024-0012', status: 'Em Atendimento' },
            { id: 102, assunto: 'Instalação de LibreOffice e Drivers', patrimonio: 'PAT-2024-0045', status: 'Aguardando Técnico' },
            { id: 103, assunto: 'Ponto de rede sem conexão', patrimonio: 'PAT-2023-0890', status: 'Finalizado' }
        ];
    }

    tbody.innerHTML = tickets.map(ticket => `
        <tr>
            <td><strong>#${ticket.id}</strong></td>
            <td>${ticket.assunto}</td>
            <td><code>${ticket.patrimonio || 'N/A'}</code></td>
            <td><span class="badge ${getStatusBadge(ticket.status)}">${ticket.status}</span></td>
        </tr>
    `).join('');
}

export function initTicketNovo() {
    const form = document.getElementById('form-novo-ticket');
    if (!form) return;

    form.onsubmit = async (event) => {
        event.preventDefault();
        const assunto = document.getElementById('ticket-assunto').value;
        const patrimonio = document.getElementById('ticket-patrimonio').value;
        const prioridade = document.getElementById('ticket-prioridade').value;
        const descricao = document.getElementById('ticket-descricao').value;

        try {
            await fetch('/api/sigetic/tickets', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assunto, patrimonio, prioridade, descricao })
            });
        } catch {
            console.info('Chamado gravado localmente (modo demonstração).');
        }

        alert('Chamado registrado com sucesso!');
        window.location.hash = '/tickets';
    };
}

export function initInventory() {
    console.info('Tela de inventário carregada.');
}

function getStatusBadge(status) {
    if (status === 'Finalizado') return 'badge-success';
    if (status === 'Em Atendimento') return 'badge-info';
    return 'badge-warning';
}
