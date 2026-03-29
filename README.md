# ✂️ BarberSaaS - Sistema de Agendamento Inteligente

![Status](https://img.shields.io/badge/Status-MVP_Concluído-success)
![Tecnologias](https://img.shields.io/badge/Tech-HTML5_|_CSS3_|_JavaScript-blue)
![Deploy](https://img.shields.io/badge/Deploy-GitHub_Pages-black)

## 📌 Sobre o Projeto
O **BarberSaaS** é um Produto Mínimo Viável (MVP) de um Software as a Service focado na gestão e agendamento para barbearias. O objetivo deste projeto foi criar uma solução rápida, de custo zero de infraestrutura e altamente responsiva para validar o mercado antes da implementação de um back-end complexo.

O sistema simula um banco de dados utilizando o `localStorage` do navegador, possuindo controle de rotas, autenticação básica e travas de segurança para assinaturas vencidas.

## 🚀 Funcionalidades (Arquitetura de 3 Pontas)

### 1. 📱 Vitrine do Cliente (`index.html` / `agenda.html`)
- Interface Mobile-First pensada para conversão.
- Agendamento dinâmico lendo os serviços e horários cadastrados pelo barbeiro.
- Integração direta com a API do WhatsApp para envio do pedido.

### 2. 💈 Painel do Barbeiro (`admin.html`)
- Proteção por tela de login (`login.html`) e reset de senha (`trocar-senha.html`).
- Gestão de equipe: Cadastro de barbeiros e seus respectivos turnos de trabalho.
- Gestão de serviços: Criação de catálogo com preços dinâmicos.
- Dashboard financeiro e agenda do dia.
- **Segurança:** Trava automática de acesso caso a mensalidade do SaaS esteja vencida.

### 3. 💼 Painel do CEO / Admin SaaS (`ceo.html`)
- Área exclusiva para o dono do software gerenciar as barbearias assinantes.
- Cadastro de novos clientes gerando usuários temporários.
- Definição de Data de Vencimento da assinatura.
- Botão de Renovação e Reset de Senha.

## 🛠️ Tecnologias Utilizadas
- **Front-end:** HTML5, CSS3 (Variáveis, Flexbox, UI/UX Premium) e JavaScript Vanilla.
- **Armazenamento:** Web Storage API (`localStorage`) para simulação de banco de dados NoSQL.
- **Hospedagem:** GitHub Pages.

## 🔗 Acesse o Projeto Online
Você pode testar o sistema diretamente pelo navegador:
👉 **[Acessar o BarberSaaS no Ar](https://passos1984.github.io/agenda-barbearia/)**

*(Nota para testes: Para acessar a área de gestão, acesse o painel do CEO adicionando `/ceo.html` ao final do link, crie uma barbearia fictícia, e use o usuário criado com a senha padrão `123456` na tela de `/login.html`)*

## 🛣️ Próximos Passos (Roadmap)
Este projeto serviu como validação de Front-end e UX. O próximo passo da arquitetura envolverá:
- [ ] Criação do Back-end em **Python (Flask/Django)**.
- [ ] Integração com banco de dados real (PostgreSQL / SQLite).
- [ ] Migração da hospedagem para um servidor definitivo (ex: PythonAnywhere).

---
*Desenvolvido com foco em resolução de problemas reais de negócios.*
