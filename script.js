// ==========================================
// SELEÇÃO DE ELEMENTOS GERAIS
// ==========================================
const selectServico = document.getElementById('servico');
const selectBarbeiro = document.getElementById('escolha-barbeiro');
const divOutroServico = document.getElementById('div-outro-servico');
const formAgendamento = document.getElementById('form-agendamento');
const listaAgendamentos = document.getElementById('lista-agendamentos');

// ELEMENTOS DO ADMIN (SERVIÇOS E EQUIPE)
const formAdminServicos = document.getElementById('form-admin-servicos');
const listaServicosCadastrados = document.getElementById('lista-servicos-cadastrados');
const selectNovoServico = document.getElementById('select-novo-servico');
const divServicoPersonalizado = document.getElementById('div-servico-personalizado');

const formAdminBarbeiros = document.getElementById('form-admin-barbeiros');
const listaBarbeirosCadastrados = document.getElementById('lista-barbeiros-cadastrados');

// ==========================================
// PARTE 1: GESTÃO DE SERVIÇOS
// ==========================================

if (selectNovoServico) {
    selectNovoServico.addEventListener('change', () => {
        if (selectNovoServico.value === 'outro') {
            divServicoPersonalizado.style.display = 'block';
        } else {
            divServicoPersonalizado.style.display = 'none';
        }
    });
}

function atualizarServicos() {
    const servicos = JSON.parse(localStorage.getItem('servicosBarber')) || [];
    if (listaServicosCadastrados) listaServicosCadastrados.innerHTML = '';
    if (selectServico) selectServico.innerHTML = '<option value="">Selecione um serviço</option>';

    servicos.forEach((s, index) => {
        if (listaServicosCadastrados) {
            const li = document.createElement('li');
            li.style.marginBottom = "10px";
            li.innerHTML = `<span>${s.nome} - R$ ${s.preco}</span> <button onclick="deletarServico(${index})" style="background:#ef4444; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">X</button>`;
            listaServicosCadastrados.appendChild(li);
        }

        if (selectServico) {
            const opt = document.createElement('option');
            opt.value = s.nome;
            opt.textContent = `${s.nome} (R$ ${s.preco})`;
            selectServico.appendChild(opt);
        }
    });

    if (selectServico) {
        selectServico.innerHTML += '<option value="outro">Outro (digite abaixo)</option>';
    }
}

if (formAdminServicos) {
    formAdminServicos.addEventListener('submit', (e) => {
        e.preventDefault();

        let nome = selectNovoServico.value;
        if (nome === 'outro') {
            nome = document.getElementById('nome-servico-personalizado').value;
        }

        const preco = document.getElementById('preco-novo-servico').value;
        const servicos = JSON.parse(localStorage.getItem('servicosBarber')) || [];

        servicos.push({ nome, preco });
        localStorage.setItem('servicosBarber', JSON.stringify(servicos));

        formAdminServicos.reset();
        divServicoPersonalizado.style.display = 'none';
        atualizarServicos();
    });
}

function deletarServico(index) {
    let servicos = JSON.parse(localStorage.getItem('servicosBarber')) || [];
    servicos.splice(index, 1);
    localStorage.setItem('servicosBarber', JSON.stringify(servicos));
    atualizarServicos();
    atualizarAgendamentos();
}

// ==========================================
// PARTE 2: GESTÃO DE EQUIPE (BARBEIROS)
// ==========================================
function atualizarBarbeiros() {
    const barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
    if (listaBarbeirosCadastrados) listaBarbeirosCadastrados.innerHTML = '';
    if (selectBarbeiro) selectBarbeiro.innerHTML = '<option value="">Com quem deseja cortar?</option>';

    barbeiros.forEach((b, index) => {
        if (listaBarbeirosCadastrados) {
            const li = document.createElement('li');
            li.style.marginBottom = "10px";
            li.innerHTML = `<span>🧔 ${b.nome} - 📱 ${b.whatsapp}</span> <button onclick="deletarBarbeiro(${index})" style="background:#ef4444; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">X</button>`;
            listaBarbeirosCadastrados.appendChild(li);
        }

        if (selectBarbeiro) {
            const opt = document.createElement('option');
            opt.value = b.nome;
            opt.textContent = b.nome;
            selectBarbeiro.appendChild(opt);
        }
    });
}

if (formAdminBarbeiros) {
    formAdminBarbeiros.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('nome-barbeiro').value;
        const whatsapp = document.getElementById('whatsapp-barbeiro').value;
        const barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
        barbeiros.push({ nome, whatsapp });
        localStorage.setItem('barbeirosSaaS', JSON.stringify(barbeiros));
        formAdminBarbeiros.reset();
        atualizarBarbeiros();
    });
}

function deletarBarbeiro(index) {
    let barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
    barbeiros.splice(index, 1);
    localStorage.setItem('barbeirosSaaS', JSON.stringify(barbeiros));
    atualizarBarbeiros();
}

// ==========================================
// PARTE 3: AGENDAMENTOS E WHATSAPP INTELIGENTE
// ==========================================
if (selectServico) {
    selectServico.addEventListener('change', () => {
        divOutroServico.style.display = selectServico.value === 'outro' ? 'block' : 'none';
    });
}

function atualizarAgendamentos() {
    const agendamentos = JSON.parse(localStorage.getItem('agendamentosBarber')) || [];
    const servicos = JSON.parse(localStorage.getItem('servicosBarber')) || [];
    const barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];

    if (listaAgendamentos) listaAgendamentos.innerHTML = '';
    let totalFaturamento = 0;

    if (agendamentos.length === 0 && listaAgendamentos) {
        listaAgendamentos.innerHTML = '<p style="text-align: center; color: #666; font-size: 14px; padding: 20px; background: #1a1a1a; border-radius: 10px;">Nenhum agendamento para hoje.</p>';
    }

    agendamentos.forEach((agend, index) => {
        const refServico = servicos.find(s => s.nome === agend.servico);
        const precoNum = refServico ? parseFloat(refServico.preco) : 0;
        totalFaturamento += precoNum;

        const refBarbeiro = barbeiros.find(b => b.nome === agend.barbeiro);
        const numeroWhats = refBarbeiro ? refBarbeiro.whatsapp.replace(/\D/g, '') : '';

        const dataF = agend.data.split('-').reverse().join('/');
        const msg = `Olá ${agend.barbeiro}, você tem um novo cliente! O(a) ${agend.nome} agendou um(a) ${agend.servico} para o dia ${dataF} às ${agend.hora}.`;

        const link = numeroWhats ? `https://wa.me/55${numeroWhats}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg)}`;

        if (listaAgendamentos) {
            const card = document.createElement('div');
            card.className = 'card-agendamento';
            card.style.background = '#252525';
            card.style.padding = '15px';
            card.style.borderRadius = '10px';
            card.style.marginBottom = '15px';
            card.style.borderLeft = '4px solid #d4af37';

            card.innerHTML = `
                <strong>👤 Cliente: ${agend.nome}</strong> <span style="float:right; color:#28a745; font-weight:bold;">R$ ${precoNum.toFixed(2)}</span><br>
                <p style="margin: 5px 0 2px; font-size: 14px;">✂️ Serviço: ${agend.servico}</p>
                <p style="margin: 0 0 5px; font-size: 14px;">🧔 Profissional: <span style="color: #d4af37; font-weight:bold;">${agend.barbeiro}</span></p>
                <small style="color: #aaa;">📅 ${dataF} - ⏰ ${agend.hora}</small>
                
                <a href="${link}" target="_blank" style="display: block; background: #25d366; color: white; text-align: center; padding: 10px; text-decoration: none; border-radius: 5px; margin-top: 10px; font-weight: bold; font-size: 14px;">🟢 Avisar o Barbeiro (${agend.barbeiro})</a>
                <button onclick="deletarAgendamento(${index})" style="width: 100%; background: transparent; color: #ef4444; border: 1px solid #ef4444; margin-top: 10px; padding: 8px; border-radius: 5px; cursor: pointer;">❌ Finalizar/Excluir Agendamento</button>
            `;
            listaAgendamentos.appendChild(card);
        }
    });

    const totalEl = document.getElementById('total-valor');
    if (totalEl) {
        totalEl.textContent = `R$ ${totalFaturamento.toFixed(2).replace('.', ',')}`;
    }
}

if (formAgendamento) {
    formAgendamento.addEventListener('submit', (e) => {
        e.preventDefault();

        let servico = selectServico.value;
        if (servico === 'outro') servico = document.getElementById('outro-servico').value;

        const nomeCliente = document.getElementById('nome').value;
        const nomeBarbeiro = selectBarbeiro.value;
        const dataAgendamento = document.getElementById('data').value;
        const horaAgendamento = document.getElementById('hora').value;

        // 1. Salva no banco de dados local
        const novo = {
            nome: nomeCliente,
            servico: servico,
            barbeiro: nomeBarbeiro,
            data: dataAgendamento,
            hora: horaAgendamento
        };

        const lista = JSON.parse(localStorage.getItem('agendamentosBarber')) || [];
        lista.push(novo);
        localStorage.setItem('agendamentosBarber', JSON.stringify(lista));

        // ==========================================
        // PARTE 2: GESTÃO DE EQUIPE (BARBEIROS)
        // ==========================================
        function atualizarBarbeiros() {
            const barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
            if (listaBarbeirosCadastrados) listaBarbeirosCadastrados.innerHTML = '';
            if (selectBarbeiro) selectBarbeiro.innerHTML = '<option value="">Com quem deseja cortar?</option>';

            barbeiros.forEach((b, index) => {
                // Exibe no painel do dono (com o horário)
                if (listaBarbeirosCadastrados) {
                    const li = document.createElement('li');
                    li.style.marginBottom = "10px";
                    // O código abaixo garante que barbeiros antigos que não tinham horário não deem erro
                    const horarioExibicao = b.horario ? b.horario : 'Horário livre';

                    li.innerHTML = `<span>🧔 ${b.nome} (${horarioExibicao}) - 📱 ${b.whatsapp}</span> <button onclick="deletarBarbeiro(${index})" style="background:#ef4444; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">X</button>`;
                    listaBarbeirosCadastrados.appendChild(li);
                }

                // Exibe na caixinha do cliente (com o horário!)
                if (selectBarbeiro) {
                    const opt = document.createElement('option');
                    opt.value = b.nome;
                    const horarioExibicao = b.horario ? b.horario : 'Horário livre';
                    opt.textContent = `${b.nome} (${horarioExibicao})`; // O cliente vai ver isso!
                    selectBarbeiro.appendChild(opt);
                }
            });
        }

        if (formAdminBarbeiros) {
            formAdminBarbeiros.addEventListener('submit', (e) => {
                e.preventDefault();
                const nome = document.getElementById('nome-barbeiro').value;
                const whatsapp = document.getElementById('whatsapp-barbeiro').value;
                const horario = document.getElementById('horario-barbeiro').value; // Puxa o horário

                const barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
                barbeiros.push({ nome, whatsapp, horario }); // Salva com o horário junto
                localStorage.setItem('barbeirosSaaS', JSON.stringify(barbeiros));
                formAdminBarbeiros.reset();
                atualizarBarbeiros();
            });
        }

        function deletarBarbeiro(index) {
            let barbeiros = JSON.parse(localStorage.getItem('barbeirosSaaS')) || [];
            barbeiros.splice(index, 1);
            localStorage.setItem('barbeirosSaaS', JSON.stringify(barbeiros));
            atualizarBarbeiros();
        }
    }

function deletarAgendamento(index) {
            let agendamentos = JSON.parse(localStorage.getItem('agendamentosBarber')) || [];
            agendamentos.splice(index, 1);
            localStorage.setItem('agendamentosBarber', JSON.stringify(agendamentos));
            atualizarAgendamentos();
        }

// INICIALIZAÇÃO AUTOMÁTICA
atualizarServicos();
    atualizarBarbeiros();
    atualizarAgendamentos();