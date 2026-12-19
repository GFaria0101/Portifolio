# Hi, I'm Gabriel Faria 👋

**English** · [Português (Brasil)](README.pt-BR.md)

I work in **Application and Production Support** and have experience in Windows and Linux systems, cloud (Azure and AWS), containers, SQL and NoSQL databases, integrations, and automation. I enjoy investigating problems, automating recurring work, and connecting people with technology.

This is my personal portfolio, where I share my career, projects, and the technologies I work with.

🔗 **[Visit my portfolio](https://gfaria0101.github.io/Portifolio/)** · **[LinkedIn](https://www.linkedin.com/in/gabrielfaria0101/)** · **[GitHub](https://github.com/GFaria0101)**

## About the project

I built this site to present my professional experience in a simple, interactive format. You can explore my background and skills and open the public version of my résumé.

- Skills in application support and IT service management, Microsoft systems, databases and integrations, monitoring, cloud and DevOps, and networks.
- Work experience and education.
- An About page covering programming languages, spoken languages, and interests.
- Projects and links to my professional profiles.
- A résumé in a separate tab with options to print or save as PDF.
- Light and dark themes with a saved browser preference.
- A language selector for Portuguese, English, Spanish, and French, including the résumé.
- A responsive layout for desktop, tablet, and mobile.

## Technologies

**React · JavaScript · Vite · CSS · Styled Components · Lottie · GitHub Pages**

## Run locally

With Node.js and npm installed:

```sh
npm ci
npm run dev -- --host 0.0.0.0 --port 3001
```

## Project structure

- `app/src/portfolio.jsx`: portfolio content and professional skills.
- `app/src/pages/`: portfolio pages.
- `app/src/components/`: shared components.
- `app/src/pages/cv/CV.jsx`: public, multilingual résumé.
- `app/src/locales/translations.json`: translated text.
- `app/src/i18n.jsx`: language selection, translated content, and visitor preference.
- `app/src/theme.js`: light and dark theme colors.

## Deployment

Every push to `main` runs the [Deploy](.github/workflows/deploy.yml) workflow, which builds the site with `npm run build` and publishes `dist/` to GitHub Pages. To check the production build locally:

```sh
npm run build
npm run preview
```

After changing professional information, run `python3 scripts/generate-cv-pdfs.py` after the build to refresh the résumé PDFs in `app/public/cv/`.

## Languages

The header selector switches languages without leaving the page. The preference is stored in `localStorage` (`gabriel-portfolio-language`), with Portuguese as the default. The résumé uses the same translated content and excludes private contact details. For backward compatibility, `cv.html` redirects to the PDF for the saved language. The `#/cv` route remains the PDF generation source.

## PDF résumé

The résumé button opens a PDF in a separate tab in the selected language. The four PDFs in `app/public/cv/` are generated from the current portfolio content. After changing professional information, build the site and rerun `scripts/generate-cv-pdfs.py`. PDF generation requires Python Playwright and Chromium. Do not restore the original PDF containing private phone, email, or address details.
