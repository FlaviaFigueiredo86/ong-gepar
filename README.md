
# 🐾 ONG GEPAR — Proteção e Adoção Animal

## 📖 Sobre o projeto

Este projeto consiste no desenvolvimento de uma plataforma web Full Stack para a ONG GEPAR (Grupo Esteiense de Proteção aos Animais de Rua), localizada em Esteio, Rio Grande do Sul.

A plataforma tem como objetivo ampliar a visibilidade dos animais disponíveis para adoção, incentivar a adoção responsável, facilitar o gerenciamento das solicitações de adoção e aproximar a comunidade do trabalho realizado pela organização.

O projeto foi desenvolvido para atender às necessidades reais da ONG GEPAR, contribuindo para a continuidade de suas atividades.

> Salvar um animal não muda o mundo inteiro, mas muda a vida dele.

## 🎯 Objetivos

- Incentivar a adoção responsável.
- Facilitar a divulgação dos animais disponíveis para adoção.
- Aproximar os interessados da ONG.
- Digitalizar o processo de solicitação de adoção.
- Facilitar o gerenciamento dos animais pelos protetores.
- Incentivar o voluntariado e as doações.
- Promover a conscientização sobre a proteção animal.

## 💻 Tecnologias utilizadas

### Front-end

- React.js
- JavaScript
- HTML5
- CSS3
- Vite
- React Router DOM

### Back-end

- Java 21
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- API REST
- Maven

### Banco de dados

- PostgreSQL
- SQL
- Modelagem relacional
- Chaves primárias e estrangeiras
- Persistência de dados

### Ferramentas de desenvolvimento

- Visual Studio Code
- Git
- GitHub
- Node.js
- NPM
- pgAdmin

## 🚀 Funcionalidades

### Área pública

- Página inicial com vitrine de animais.
- Listagem dinâmica com filtros por espécie.
- Página individual com informações e fotos dos animais.
- Formulário de solicitação de adoção.
- Guia de adoção responsável em PDF.
- Página institucional sobre a ONG.
- Informações sobre voluntariado.
- Orientações sobre doações e lares temporários.
- Perguntas frequentes.
- Integração com Instagram e WhatsApp.
- Layout responsivo para computadores, tablets e celulares.
- Retirada automática dos animais adotados da vitrine pública.

### Área dos Protetores

Área administrativa com acesso restrito mediante autenticação.

- Cadastro de novos animais.
- Inclusão e atualização de fotos.
- Edição das informações dos animais.
- Gerenciamento dos animais cadastrados.
- Controle da situação dos animais.
- Registro dos animais adotados.
- Recebimento das fichas de adoção.
- Classificação automática do perfil dos interessados.
- Avaliação das solicitações de adoção.
- Registro de observações pela equipe.
- Armazenamento das informações no banco de dados.

### Situações das solicitações de adoção

- Pendente.
- Em análise.
- Aprovada.
- Não aprovada.

A classificação automática auxilia os protetores na análise das solicitações, mas a decisão final é realizada pela equipe da ONG.

## 🔗 Arquitetura do projeto

O sistema utiliza uma arquitetura Full Stack, integrando interface, regras de negócio e persistência de dados.

```text
Usuário
   |
Front-end — React.js
   |
API REST
   |
Back-end — Java / Spring Boot
   |
Banco de dados — PostgreSQL
```

O front-end utiliza componentes reutilizáveis, navegação entre páginas e consumo de API REST.

O back-end é responsável pelas regras de negócio, autenticação, processamento das solicitações e comunicação com o banco de dados.

O PostgreSQL é responsável pelo armazenamento persistente dos animais e das solicitações de adoção.

## 📡 Principais endpoints da API

| Método | Endpoint | Funcionalidade |
|--------|----------|----------------|
| GET | /api/animais | Listar animais |
| GET | /api/animais/{id} | Consultar animal |
| POST | /api/animais | Cadastrar animal |
| PUT | /api/animais/{id} | Atualizar animal |
| DELETE | /api/animais/{id} | Excluir animal |
| POST | /api/adocoes | Enviar solicitação de adoção |
| GET | /api/adocoes | Consultar solicitações |
| PUT | /api/adocoes/{id} | Avaliar solicitação |

As operações administrativas exigem autenticação.

## 🔒 Segurança

- Autenticação da Área dos Protetores.
- Controle de acesso com Spring Security.
- Proteção das fichas de adoção contra consultas não autorizadas.
- Restrição das operações de cadastro, edição e exclusão de animais.
- Utilização de variáveis de ambiente para senhas.
- Validação das informações recebidas pelo back-end.

A segurança deverá ser revisada antes da publicação definitiva, incluindo a utilização de HTTPS e a configuração das credenciais de produção.

## 🗄️ Banco de dados

O banco de dados PostgreSQL armazena as informações relacionadas aos animais e às solicitações de adoção.

### Principais tabelas

- animais
- solicitacoes_adocao

As tabelas possuem relacionamento por meio de chaves estrangeiras, permitindo associar uma solicitação de adoção ao animal escolhido.

## ⚙️ Instalação e execução local

### Pré-requisitos

- Git
- Node.js e NPM
- Java JDK 21
- PostgreSQL

### 1. Clonar o repositório

```bash
git clone https://github.com/isabelmatoss/Ong-Gepar.git
cd Ong-Gepar
git switch versao-isabel
```

### 2. Instalar as dependências do front-end

```bash
npm install
```

### 3. Configurar o banco de dados

Criar um banco de dados PostgreSQL chamado:

```text
gepar
```

Importar o arquivo SQL do projeto:

```text
gepar_adocao_final.sql
```

Conferir a estrutura das tabelas e aplicar as atualizações necessárias para a versão atual do sistema.

### 4. Configurar as variáveis de ambiente

Criar o arquivo `.env.local` na raiz do projeto:

```env
VITE_API_URL=http://localhost:8080/api
```

Configurar as variáveis de ambiente do back-end no CMD:

```cmd
set "DB_PASSWORD=SUA_SENHA_DO_POSTGRESQL"
set "GEPAR_PASSWORD=SUA_SENHA_DOS_PROTETORES"
```

As senhas reais não devem ser publicadas no GitHub.

### 5. Executar o back-end

```cmd
mvnw.cmd spring-boot:run
```

Servidor da API:

http://localhost:8080

### 6. Executar o front-end

Em outro terminal:

```bash
npm run dev
```

Acessar:

http://localhost:5173

## 🧪 Testes realizados

- [x] Integração entre front-end e back-end.
- [x] Conexão com PostgreSQL.
- [x] Listagem dos animais.
- [x] Cadastro de animais com foto.
- [x] Edição de animais.
- [x] Persistência das alterações no banco de dados.
- [x] Registro de animais adotados.
- [x] Retirada dos animais adotados da vitrine.
- [x] Envio das solicitações de adoção.
- [x] Avaliação das fichas de adoção.
- [x] Testes básicos de autenticação e permissões.
- [x] Responsividade para celulares e tablets.
- [x] Limpeza dos registros de teste.

## 🤝 Sobre a ONG GEPAR

A ONG GEPAR atua na proteção, recuperação e adoção responsável de animais em situação de abandono e vulnerabilidade.

Seu trabalho contribui para a construção de uma sociedade mais consciente, solidária e comprometida com o bem-estar animal.

📍 Esteio — Rio Grande do Sul

📱 [Instagram da ONG GEPAR](https://www.instagram.com/dinaonggepar/)

## 👩‍💻 Equipe de desenvolvimento

- Flávia Figueiredo
- Adrya
- Isabel Matos
- Renata Hugentobler

Projeto desenvolvido em equipe, com foco na aplicação dos conhecimentos de desenvolvimento web Full Stack e na criação de uma solução tecnológica com impacto social.

## 📌 Status do projeto

- Desenvolvimento Full Stack concluído.
- Integração com banco de dados realizada.
- Funcionalidades principais testadas.
- Hospedagem definitiva pendente.

## ❤️ Propósito

Mais do que desenvolver uma plataforma, este projeto busca utilizar a tecnologia como instrumento de transformação social, conectando pessoas e animais a novas oportunidades.

O sistema foi desenvolvido para uma organização real, com o propósito de continuar sendo utilizado pela ONG GEPAR e contribuir para a proteção e adoção responsável dos animais.

---

**Tecnologia, solidariedade e amor pela causa animal. 🐾**

