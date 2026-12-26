# Mini ITSM

## A estrutura
```plaintext
Projeto ──► Mini-ITSM/
            ├── /db/
            |   └── init.sql
            ├── /FluxoTIC/
            |   ├── src/
            |   |   ├── css/    ──► arquivos de estilo
            |   |   ├── js/     ──► arquivos para controle de fluxo do frontend
            |   |   └── views/  ──► arquivos html
            |   ├── Dockerfile
            |   ├── index.html
            |   ├── nginx.conf
            |   └── Readme-FluxoTIC.md
            ├── /SIGEPAT/
            |   ├── .mvn/
            |   ├── src/        ──► regras de negócio da api
            |   ├── target/
            |   ├── Dockerfile
            |   ├── pom.xml
            |   └── Readme-SIGEPAT.md
            ├── /SIGETIC/
            └── docker-compose.yml
            SIGETIC/
            |   ├── .mvn/
            |   ├── src/        ──► regras de negócio da api
            |   ├── target/
            |   ├── Dockerfile
            |   ├── pom.xml
            |   └── Readme-SIGEPAT.md
            ├── docker-compose.yml
            └── Readme.md
```

## Roadmap para Testes

### **Opção 1**: Banco no Docker, API na IDE (melhor para desenvolver)
```bash
cd ~/GitHub/CNJ_ITSM
sudo docker compose up -d postgres     # sobe SÓ o banco do compose da raiz
```
Depois rode o SIGEPAT pela IDE (botão Run) ou no terminal:
```bash
cd SIGEPAT
./mvnw spring-boot:run
```
O `application.yaml` aponta para `localhost:5432`, que é exatamente onde o banco do Docker está exposto. Com isso:
- breakpoints e debug funcionam;
- depois de mudar o código, basta reiniciar a API, sem rebuild de imagem.

### **Opção 2**: Tudo no Docker, mas só o necessário
O mesmo compose da raiz pode subir serviços específicos:
```bash
cd ~/GitHub/CNJ_ITSM
sudo docker compose up --build postgres sigepat
```
Frontend e SIGETIC ficam desligados.

### **Opção 3**: Sem Docker nenhum
Instale o PostgreSQL direto no Linux (`sudo apt install postgresql`), crie o banco `cnj_inventory` e rode `./mvnw spring-boot:run`.

---

### No Postman
Em qualquer uma das opções, a API responde em:
```text
http://localhost:8080/api/sigepat/...
```
(No compose, o SIGETIC fica na porta `8081`.)

### Resumindo
| Arquivo | Para que serve |
|---|---|
| **`Dockerfile`** de cada API | Ensina o Docker a **construir** aquela API |
| **`docker-compose.yml`** da raiz | Ensina o Docker a **ligar** tudo junto. Você escolhe quais serviços subir |

Um compose só, na raiz, já atende todos os cenários. Para o dia a dia de uma API, recomendo a **Opção 1**.

Boa pergunta, e a resposta é: **na verdade elas não estão em portas diferentes.** Dentro do Docker, as duas usam a **porta 8080**.

### O que significa `"8081:8080"`

```yaml
sigetic:
  ports:
    - "8081:8080"   # porta_no_seu_PC : porta_dentro_do_container
sigepat:
  ports:
    - "8080:8080"
```

- **Lado direito (8080):** a porta dentro do container. Cada container funciona como um computador separado, com seu próprio endereço na rede do Docker (`sigetic` e `sigepat`). Por isso os dois podem usar a 8080 ao mesmo tempo sem conflito.
- **Lado esquerdo (8080 / 8081):** a porta aberta **no seu PC**. O seu PC é um só, e uma porta só pode ter um dono. Daí a necessidade de números diferentes.

### Quem usa cada porta

```text
Navegador ──► localhost:3000 (Nginx)
                 ├── /api/sigetic/... ──► sigetic:8080   (rede interna do Docker)
                 └── /api/sigepat/... ──► sigepat:8080   (rede interna do Docker)
```

O **FluxoTIC nunca usa 8080 nem 8081**. O navegador só fala com a porta **3000**, e o Nginx encaminha pelo **caminho da URL** (`/api/sigetic` ou `/api/sigepat`), não pela porta. Isso está no [nginx.conf](file:///home/danielcubo/GitHub/CNJ_ITSM/FluxoTIC/nginx.conf), que aponta os dois para `:8080`.

As portas 8080/8081 do seu PC servem só para **você testar direto no Postman**, sem passar pelo Nginx.

### Então você pode escolher

**A) Não expor as APIs no seu PC** (mais seguro, ideal para produção). Basta remover o `ports:` das APIs no compose:
```yaml
sigetic:
  build: ./SIGETIC
  # sem "ports:" → só o Nginx consegue falar com ela
```
No Postman você testa passando pelo Nginx: `http://localhost:3000/api/sigetic/...`

**B) Manter como está** (prático no desenvolvimento): Postman direto em `localhost:8080` (SIGEPAT) e `localhost:8081` (SIGETIC).

### Onde a porta diferente é obrigatória de verdade

É quando você roda **as duas APIs pela IDE ao mesmo tempo, fora do Docker**. Aí as duas estão no mesmo computador, e o Spring Boot usa 8080 por padrão nas duas, então a segunda dá erro *"Port 8080 already in use"*. A solução é fixar uma porta no `application.yaml` do SIGETIC:
```yaml
server:
  port: 8081
```

**Resumindo:** a porta diferente não tem nada a ver com o FluxoTIC. É só uma questão de não colidir no **seu PC**.


# Maven ou sem Maven
Quando eu preciso do maven?

Se eu estiver usando um contêiner, eu não 



Aula Online: Relações Humanas
Sexta-feira, 4 de dezembro · 19:00 – 20:00
Fuso horário: Horário Padrão de Brasília - São Paulo
Como participar do Google Meet
Link da videochamada: https://meet.google.com/rvt-ribp-wcu


Eu vi um vídeo no youtube sobre os 3 números que mostram a carreira qua a alma busca viver em 2027.
Número 1: Destino. Vem da soma da minha data de nascimento até sobrar um único número no final.
Prós: O que veio fazer. O chamado
  - competência
Contra: Onde costuma travar
  - Está longe do próprio destino



Número 2: Missão. Vem do nome completo. Cada letra vira um número.
Mostra o caminho prático
Os tipos de trabalho em que o talento vira dinheiro.



Número 3: Ano pessoal. Vem da soma do dia e mês do aniversário somados com 2027.

Mostra o ritmo do seu ano. se é ano de começar, construir, aparecer ou colher


Segundo o vídeo o:
Primeiro número: mostra o que a alma veio fazer nesse mundo. O chamado. E também onde costuma travar, quando está longe do próprio destino.
Segundo número: Mostra o caminho prático. Os tipos de trabalho em que o talento vira dinheiro.
Terceiro número: Mostra o ritmo. Se é ano de começar, construir, aparecer ou colher.

Faça uma análise com os resultados obtidos.

