ONG GEPAR — Proteção e Adoção Animal

📖 Sobre o projeto

Este projeto consiste no desenvolvimento de uma plataforma web para a ONG GEPAR (Grupo Esteiense de Proteção aos Animais de Rua), localizada em Esteio, Rio Grande do Sul.

A plataforma tem como objetivo ampliar a visibilidade dos animais disponíveis para adoção, incentivar a adoção responsável, divulgar campanhas e aproximar a comunidade do trabalho realizado pela organização.

Salvar um animal não muda o mundo inteiro, mas muda a vida dele.

🎯 Objetivos

Incentivar a adoção responsável.

Facilitar a divulgação dos animais disponíveis para adoção.

Aproximar os interessados dos responsáveis pelos animais.

Incentivar o voluntariado e as doações.

Promover a conscientização sobre a proteção animal.

💻 Tecnologias utilizadas no front-end

React.js

JavaScript

HTML5

CSS3

Vite

React Router DOM

Git e GitHub

🚀 Funcionalidades

Página inicial com vitrine de animais.

Listagem dinâmica com filtros por espécie.

Página individual com informações e fotos dos animais.

Contato direto com os responsáveis pelo WhatsApp.

Formulário de interesse em adoção.

Guia de adoção responsável em PDF.

Calendário de feiras e eventos.

Página institucional sobre a ONG.

Informações sobre voluntariado.

Orientações sobre doações e lares temporários.

Perguntas frequentes.

Integração com Instagram e WhatsApp.

Layout responsivo para computadores, tablets e celulares.

🔗 Arquitetura do projeto

O projeto está sendo desenvolvido em equipe, seguindo uma arquitetura Full Stack.

Front-end: React.js.

Back-end previsto: Java com Spring Boot e API REST.

Banco de dados previsto: PostgreSQL.

O front-end utiliza componentes reutilizáveis, navegação entre páginas e uma camada de serviços preparada para a futura integração com a API REST.


🤝 Sobre a ONG GEPAR

A ONG GEPAR atua na proteção, recuperação e adoção responsável de animais em situação de abandono e vulnerabilidade.

Seu trabalho contribui para a construção de uma sociedade mais consciente, solidária e comprometida com o bem-estar animal.

📍 Esteio — Rio Grande do Sul

📱 Instagram da ONG GEPAR

👩‍💻 Desenvolvimento

Projeto desenvolvido em equipe, com foco na aplicação dos conhecimentos de desenvolvimento web e na criação de uma solução tecnológica com impacto social.

❤️ Propósito

Mais do que desenvolver uma plataforma, este projeto busca utilizar a tecnologia como instrumento de transformação social, conectando pessoas e animais a novas oportunidades.

Tecnologia, solidariedade e amor pela causa animal. 🐾

## Como executar o projeto no Windows

### Pré-requisitos

- Node.js e NPM
- Java JDK 21
- PostgreSQL
- Git

### Configuração do banco de dados

1. Criar um banco de dados chamado `gepar` no PostgreSQL.
2. Importar o arquivo `gepar_adocao_atualizado.sql` para criar a estrutura do banco vazio.
3. Importar o arquivo `animais_gepar.sql` para cadastrar os 19 animais.

### Configuração do front-end

Copiar o arquivo `.env.example` para `.env.local`.

O endereço da API deve ser:

`VITE_API_URL=http://localhost:8080/api`

### Iniciar o back-end

1. Executar `iniciar-backend.bat`.
2. Informar a senha do PostgreSQL.
3. Definir a senha de acesso dos protetores.
4. Aguardar a inicialização do Spring Boot na porta 8080.

### Iniciar o front-end

1. Executar `iniciar-frontend.bat`.
2. Aguardar a inicialização do Vite.
3. Acessar http://localhost:5173.

Manter as duas janelas do terminal abertas durante a utilização do sistema.

### Segurança

As senhas são configuradas localmente e não devem ser publicadas no GitHub.

### Status do projeto

- Integração Full Stack concluída em ambiente local.
- Funcionalidades principais testadas.
- Arquivos de inicialização testados no Windows.
- Validação da restauração do banco pendente.
- Inclusão das histórias reais da ONG pendente.
- Revisão final de segurança pendente.
- Hospedagem definitiva pendente.
