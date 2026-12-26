



## Estrutura de Diretórios e Arquivos Java
- **src/main/java/**: Guarda todo o código-fonte da aplicação organizado em pacotes (model, controller, view, service).
- **src/main/resources/**: Armazena arquivos de configuração (ex: application.properties), templates e recursos estáticos.
- **src/test/java/**: Contém os testes unitários e de integração do sistema.
- **pom.xml** ou **build.gradle**: Arquivo de configuração de build e gerenciamento de dependências (via Maven ou Gradle).

## Arquitetura e Camadas

- **Model (Modelo)**: Representa as entidades de negócio, regras do domínio e a comunicação com o banco de dados.
- **Controller (Controle)**: Intermedeia as requisições, processa a lógica da aplicação e gerencia o fluxo de dados.
- **Service (Regras)**: Contém as regras
- **View (Visão)**: A interface com o usuário, que pode ser gráfica (Swing), web ou uma API REST.




## Compilação
```bash
javac -d ./../bin Variavel.java
```

## A diferença entre `.war` e `.jar`
- **`.jar`**: Java Archive.
- **`.war`**: Web Application Archive.
### **`.jar`**: Java Archive.

## O Arquivo `.xml`
O e**X**tensible **M**arkup **L**anguage é uma linguagem de marcação baseado em texto

### `.xml` vs. `json`