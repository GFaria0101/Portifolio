# Olá, eu sou Gabriel Faria 👋

[English](README.md) · **Português (Brasil)**

Sou profissional de **Suporte Aplicacional e de Produção**, com experiência em sistemas Windows e Linux, cloud (Azure e AWS), contêineres, bancos de dados SQL e NoSQL, integrações e automação. Gosto de investigar problemas, transformar rotinas em soluções e conectar pessoas e tecnologia.

Este é o meu portfólio pessoal: um espaço para apresentar a minha trajetória, compartilhar os meus projetos e mostrar as tecnologias com que trabalho.

🔗 **[Visite o meu portfólio](https://gfaria0101.github.io/Portifolio/)** · **[LinkedIn](https://www.linkedin.com/in/gabrielfaria0101/)** · **[GitHub](https://github.com/GFaria0101)**

## Sobre o projeto

Construí este site para reunir a minha experiência profissional em uma apresentação simples e interativa. Aqui você pode conhecer minha trajetória, explorar minhas competências e abrir uma versão pública do meu currículo.

O portfólio inclui:

- Apresentação e competências em suporte aplicacional e gestão de serviços de TI, sistemas Microsoft, bancos de dados e integrações, monitoramento, cloud e DevOps, e redes.
- Experiência profissional e formação acadêmica.
- Página sobre mim, com linguagens, idiomas e interesses.
- Projetos e links para os meus perfis profissionais.
- CV em uma aba separada, com opção de impressão ou exportação para PDF.
- Temas claro e escuro, com a preferência salva no navegador.
- Seletor de português, inglês, espanhol e francês, incluindo o CV.
- Layout responsivo para computador, tablet e celular.

## Tecnologias

**React · JavaScript · Vite · CSS · Styled Components · Lottie · GitHub Pages**

## Executar localmente

Com Node.js e npm instalados:

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3001
```

## Organização

- `app/src/portfolio.jsx`: conteúdo e competências profissionais.
- `app/src/pages/`: páginas do portfólio.
- `app/src/components/`: componentes compartilhados.
- `app/src/pages/cv/CV.jsx`: versão pública e multilíngue do CV.
- `app/src/locales/translations.json`: traduções dos textos.
- `app/src/i18n.jsx`: idioma, conteúdo traduzido e preferência do visitante.
- `app/src/theme.js`: cores dos temas claro e escuro.

## Publicação

Cada envio para a `main` executa o workflow [Deploy](.github/workflows/deploy.yml), que gera o site com `npm run build` e publica a pasta `dist/` no GitHub Pages. Para conferir a versão de produção localmente:

```sh
npm run build
npm run preview
```

Após alterar dados profissionais, execute `python3 scripts/generate-cv-pdfs.py` depois do build para atualizar os PDFs do currículo em `app/public/cv/`.

## Idiomas

O seletor no cabeçalho permite mudar de idioma sem sair da página. A preferência é salva em `localStorage` (`gabriel-portfolio-language`), com português como padrão. O CV usa o mesmo conteúdo traduzido do portfólio e mantém os dados de contato privados fora da apresentação. `cv.html` encaminha diretamente para o PDF no idioma salvo, mantendo compatibilidade com os links antigos. A rota `#/cv` permanece como fonte para gerar os PDFs.

## Currículo em PDF

O botão «Veja meu currículo» abre um PDF em outra aba, no idioma selecionado. Os PDFs ficam em `app/public/cv/` e são gerados a partir do conteúdo atual do portfólio. Após alterar dados profissionais, execute `scripts/generate-cv-pdfs.py` depois do build para atualizar as quatro versões. A geração requer Python Playwright e Chromium; não reintroduza o PDF original com telefone, e-mail ou endereço.
