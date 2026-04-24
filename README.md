# CVForge — Gerador de Currículos Profissionais

Construa currículos elegantes em minutos com o CVForge. Uma solução completa para preenchimento de dados e geração de PDF via servidor.

## Pré-requisitos
- Node.js ≥ 18
- npm

## Instalação
```bash
npm install
```

## Execução
```bash
npm start
```
Acesse: [http://localhost:3000](http://localhost:3000)

## Como usar
1. Preencha seus **Dados Pessoais** e faça upload de uma foto opcional.
2. Escreva seu **Objetivo Profissional** (mínimo 30 caracteres).
3. Adicione suas **Formações Acadêmicas** e **Experiências Profissionais** usando os botões dinâmicos.
4. Escolha um dos 3 estilos (**Clássico, Moderno ou Minimalista**) e adicione suas habilidades.
5. Clique em **Gerar PDF** e salve seu novo currículo!

## Estrutura de Pastas
- `server/`: Lógica do backend, rotas e geração de PDF.
- `public/`: Frontend vanilla JS, CSS e HTML.
- `server/templates/`: Arquivos HTML base para os diferentes estilos de currículo.

## Tecnologias Utilizadas
- **Backend:** Node.js, Express, Puppeteer, Multer, express-validator.
- **Frontend:** Vanilla HTML, CSS (Glassmorphism), JavaScript.

---
*Desenvolvido com foco em UX e visual premium.*
