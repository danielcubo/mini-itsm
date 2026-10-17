# SIGETIC
Sistema de Gestao de Serviços de Tecnologia de Informação e Comunicação
É um ITSM como o GLPI.

# Objetivo
Desenvolver um programa que seria um mini-itsm como o glpi. E o geafin juntos.

Ou seja, um sistema que irá gerenciar a demanda de troca e outro que irá gerenciar os dados de patrimônio e organograma do cnj.

Ex:
```plaintext
Setor:
└── SG Secretaria Geral
    └── DTI Departamento de Tecnologia da Informação e Comunicação
        └── DGP Diretoria de Gestão, Projetos e Processos
            └── CORE Coordenadoria de Relacionamento com Usuários
                └── SEATE Coordenadoria de Relacionamento com Usuários

Endereço:
└── SEDE (SAF Sul Quadra 2 Lotes 5/6)
    └── Bloco F
        └── Sala 402

Chefe de Seção:
└── Andreza Maris Gomes Silva Santos
```

# Tecnologias
- Versionamento de código
    - git
- Repositório
    - GitHub
- Contêiners
    - Docker
    - Docker-compose
    - YAML
- Linguagens de programação:
    - JavaScript Vanilha no Front-end desacoplado com Node.js e NPM
    - Java 21 no backend com maven e Springboot
- Gerenciamento de Dados
    - PostgreSQL

## Por quê Spring Boot
O Tomcat já vem embutido dentro do arquivo `.jar` no SpringBoot.

Você pode clicar em **Play/Run** na sua IDE ou rodar `./mvnw spring-boot:run`, e pronto, a API já está no ar.

Usa uma imagem leve de Java puro no Docker (eclipse-temurin:21-jre) rodando `java -jar app.ja`

Para fazer o deploy no provedor, você só copia o arquivo `sigetic.jar` para o servidor e executa

## Organização de configuração do Projeto
- Group: cnj.itsm
- Artifact: sigetic
- Package name: cnj.itsm.sigetic
- Packaging: .jar
- Configuration: YAML
- Java: 21

# Ambiente de Desenvolvimento
- **No trabalho**: Windows 11 pro com WSL
- **Em casa**: Debian 13

# Configuração do Ambiente de Desenvolvimento

- Dentro do terminal do WSL (abra o Ubuntu/Debian no terminal do Windows):
```bash
# Atualizar repositórios
sudo apt update && sudo apt upgrade -y

# Instalar Git, Java 21 (OpenJDK) e Maven
sudo apt install -y git openjdk-21-jdk maven curl
```

Arquivo de Inicialização Rápida: `docker-compose.yml`

* **Para iniciar o banco:** `docker compose up -d`
* **Para derrubar:** `docker compose down`

# Sugestão de Modelagem Relacional (Estrutura CNJ)

No seu Spring Boot (via JPA/Hibernate), separe a hierarquia em entidades relacionais auto-referenciadas para acomodar a Portaria Presidência nº 388/2023:

1. **UnidadeOrganizacional** (`id`, `sigla`, `nome`, `nivel`, `id_unidade_pai`):
* *Exemplo:* SG $\rightarrow$ DTI $\rightarrow$ DGP $\rightarrow$ CORE $\rightarrow$ SEATE.


2. **LocalizacaoFisica** (`id`, `predio`, `bloco`, `andar`, `sala`).
3. **Responsavel** (`id`, `nome`, `cargo_funcao`, `email`).
4. **AtivoTIC** (`id`, `patrimonio`, `modelo` [C6200/C6300], `id_unidade`, `id_localizacao`, `id_usuario_cautela`).
5. **OrdemTroca / Ticket** (`id`, `id_ativo_antigo`, `id_ativo_novo`, `status` [PENDENTE, AGENDADO, CONCLUIDO], `data_troca`, `tecnico_responsavel`).

Dessa forma, a API REST em Spring Boot responderá com payloads limpos em JSON (ex.: `GET /api/v1/secoes/hierarquia` e `POST /api/v1/trocas`), prontos para consumo tanto pelo seu front-end Vanilla quanto pelos conectores Web/REST do Power BI.

# Padrão de Projeto

### 1. Como conectar o Front aos Backends
- *API Gateway / BFF (Backend For Frontend)*

Neste modelo, o seu front-end conversa com apenas um ponto central de entrada (uma API), e esse ponto orquestra as chamadas para o SIGEPAT e o SIGETIC.

#### **Via Nginx (Reverse Proxy):** No próprio contêiner do Front-end (Nginx), você cria regras de redirecionamento:
* `/api/sigepat/*` $\rightarrow$ redireciona internamente para o contêiner do SIGEPAT.
* `/api/sigetic/*` $\rightarrow$ redireciona internamente para o contêiner do FluxoTIC.
* *O JavaScript faz requisições apenas para URLs relativas como `/api/sigepat/unidades` e `/api/sigetic/tickets`, eliminando problemas de CORS.*

Essa é uma **excelente ideia arquitetural** e é exatamente a abordagem padrão adotada no desenvolvimento corporativo para unificar múltiplos módulos de negócio sem criar um monólito confuso.

Ao criar uma interface única em JavaScript que conversa com os dois sistemas, você transforma sua solução em um portal integrado de atendimento e patrimônio.

### 2. Como organizar a Interface Única (JavaScript Vanilla)

No front-end, estruture seu código de forma modular para que as regras de tela não fiquem misturadas:

```plaintext
FluxoTIC/
├── src/
|   ├── css/
|   |   └── style.css
|   ├── js
|   |   ├── controllers/
|   |   |   ├── authController.js
|   |   |   ├── inventoryController.js
|   |   |   └── ticketController.js
|   |   ├── routes/
|   |   |   └── router.js
|   |   └── app.js
|   └── views/
|       ├── home.html
|       ├── login.html
|       ├── register.html
|       └── ticket-list.html
├── .gitignore
├── docker-compose.yml
├── index.html
├── nginx.conf
└── Readme.md
```

**Exemplo de fluxo integrado no front-end:**

1. O técnico abre a tela do **FluxoTIC** para criar uma ordem de troca.

2. O formulário faz uma consulta ao **SIGEPAT** para preencher a listagem do setor (`SG -> DTI -> DGP...`) e selecionar o responsável e o ativo atual (ex: Notebook C6200).

3. Ao salvar, o chamado é registrado no **SIGETIC** já com os IDs patrimoniais vinculados.

* **Desacoplamento nos Bastidores:** Mesmo que a interface seja unificada, manter os backends/APIs com responsabilidades bem definidas (gestão de estrutura x fluxo de atendimento) facilita a integração futura da TI em outros sistemas institucionais do órgão.