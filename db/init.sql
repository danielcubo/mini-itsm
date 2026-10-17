-- 1. Base de Dados para patrimônio do SIGEPAT
CREATE DATABASE cnj_inventory;

-- 2. Base de Dados para chamados - tickets -  do SIGETIC
CREATE DATABASE cnj_tickets;

-- Opcional: Garante permissões totais para o usuário postgres
GRANT ALL PRIVILEGES ON DATABASE cnj_inventory TO postgres;
GRANT ALL PRIVILEGES ON DATAVASE cnj_tickets TO postgres;