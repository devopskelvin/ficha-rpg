# Gerador de Ficha de RPG - DevOps & CI/CD Demo 🚀

Este projeto é uma aplicação web simples (HTML/CSS/JavaScript) para criar fichas de personagens de RPG. O seu principal objetivo não é a complexidade do sistema, mas sim demonstrar, na prática, um fluxo completo e profissional de **CI/CD (Integração e Entrega Contínuas)**, além de boas práticas de desenvolvimento. 

## 🌟 O Que o Projeto Demonstra?

- **Frontend Atraente**: Uma interface rica, visualmente impactante, com *glassmorphism* e animações responsivas fáceis, sem misturar regras de negócio no arquivo de rotina de UI (`app.js`).
- **Arquitetura Desacoplada**: A lógica de gerar atributos e validar personagens (`logic.js`) é totalmente separada da interação com a tela, o que possibilita testes unitários profundos, garantindo manutenibilidade.
- **Testes Unitários em JS**: Utilização do framewok de testes *Vitest* para certificar que a estrutura vital (a regra do jogo) funcione como planejado, a qualquer tempo!
- **Integração Contínua (CI)**: Pipeline automatizado no GitHub Actions rodando testes a cada Push ou Pull Request e verificando cobertura de código.
- **Inspeção de Qualidade**: Pipeline integrado ao *SonarCloud* em nuvem para rastrear *code smells*, dívidas técnicas e rastreamento de inseguranças em JS (a ser conectado via chaves `SONAR_TOKEN` aos segredos do repositório).
- **Entrega Contínua (CD)**: Se os testes passarem sem detecção de falha, ocorre o "Deploy" visível no **GitHub Pages**, disponibilizando a aplicação automaticamente em ambiente web após o "Push".

## 🛠️ Tecnologias
- **HTML5**, **CSS3 (Customizado Moderno / Glassmorphism)**, **JS Puro (Vanilla - ES Modules)**
- **Vitest** (Testes e Cobertura)
- **GitHub Actions** (CI/CD Automático)
- **SonarCloud** (Scanner de Qualidade)
- **GitHub Pages** (Hospedagem)

## 📁 Estrutura do Código
```
├── .github/workflows/
│   └── ci-cd.yml      # Configuração do Pipeline Global
├── src/
│   ├── logic.js       # Regras de Negócio Puras (Gerador e Validador)
│   └── app.js         # Manipulação do DOM (Interface com Usuário)
├── tests/
│   └── logic.test.js  # Bateria de testes unitários
├── css/
│   └── style.css      # Estilização visual atraente
├── index.html         # Template do Site Central
└── package.json       # Configuração de pacotes (Teste Vitest)
```

## 🚀 Como Executar Localmente

### Pré-requisitos
- Ter o **[Node.js](https://nodejs.org)** instalado em sua máquina.

1. Clone o repositório ou obtenha os arquivos.
2. Na raiz do projeto, instale as dependências executando:
   ```bash
   npm install
   ```
3. Para validar que o sistema está seguro, rode os testes:
   ```bash
   npm run coverage
   ```
4. Se todos os testes passarem na sua máquina, quer dizer que você tem qualidade na camada de lógica!
5. Para testar a interface basta abrir o arquivo `index.html` em seu navegador web (Usando a extensão *Live Server* do VSCode ou até dando clique duplo nele).

## Configurando no GitHub

1. Realize o Push deste commit inicial.
2. Para que o bot do **GitHub Actions** consiga lançar no *GitHub Pages*, no seu repositório do github acesse `Settings > Actions > General > Workflow permissions` e marque `Read and write permissions`.
3. Acesse também `Settings > Pages`, e confirme se a opção Source está voltada para o GitHub Actions (se estiver usando Deploy automatizado do Action peaceiris/actions-gh-pages costuma-se usar branch `gh-pages`). Pode manter caso acompanhe o Deploy via branch `gh-pages` gerado.
4. Para o uso do SonarCloud: Crie conta através do seu perfil do GitHub em https://sonarcloud.io, integre seu repositório de Ficha-RPG, e insira o `SONAR_TOKEN` gerado lá em `Settings > Secrets and variables > Actions > New repository secret`.