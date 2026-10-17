# FluxoTIC

## Estrutura
```plaintext
FluxoTIC/
├── src/
|   ├── css/
|   |   └── style.css
|   ├── js
|   |   ├── controllers/
|   |   |   ├── authController.js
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
## Como testar com o Docker
Abra o terminal na pasta do projeto e execute:
1. Para testar o Frontend no Nginx:
Se os arquivos `.war` do Tomcat ainda não estiverem compilados na sua máquina, use a flag `--no-deps` para o Docker subir apenas o Nginx com o seu frontend:

```bash
docker compose up --no-deps frontend
```

2. Para testar o Frontend + APIs Tomcat: Se os arquivos `.war` do Tomcat já existirem nas pastas.
```bash
# Se tiver apenas o arquivo docker-compose.yaml
docker compose up -d

# Se tiver o arquivo docker-compose.yaml + Dockerfile
docker compose up --build
```

No Linux, o serviço do Docker roda como `root`. Se o seu usuário não tem permissão para acessar o arquivo `/var/run/docker.sock`, ele bloqueia o comando.

Como resolver o erro de permissão?

Opção 1: Rápida
```bash
sudo docker compose up --no-deps frontend
```
Opção 2: Definitiva

Para dar permissão permanente ao seu usário no Docker, rode estes dois comandos uma única vez:
```bash
# 1. Adiciona o seu usuário ao grupo do docker
sudo usermod -aG docker $USER

# 2. Atualiza o grupo na sessão atual do terminal
newgrp docker
```

Depois disso, você poderá rodar comandos do Docker direto sem precisar de `sudo`

3. Abra o navegador:
```plaintext
http://localhost:3000
```

4. Para parar o container do Docker a qualquer momento, aperte `Ctrl + C` ou digite:
```bash
sudo docker compose down
```

## Comandos úteis para o dia a dia
- Ver logs em tempo real
```bash
docker compose logs -f frontend
```