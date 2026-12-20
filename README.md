# Portfolio

My personal portfolio website, built with React and Vite.

The site showcases my software engineering experience, projects, technical skills, and contact information.

## Tech Stack

- React
- Vite
- JavaScript
- HTML
- CSS
- Vercel

## Running Locally

Clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

Portfolio content is maintained in:

```text
src/content.js
```

This includes:

- Work experience
- Featured projects and their measured results
- Skills and education
- Contact details and the recruiter summary

The content mirrors my resume. When the resume changes, update `src/content.js` and replace the PDF together.

- Resume PDF served by the site: `public/Sutej_Yadavanahalli_Manjunath_Resume.pdf`
- Resume LaTeX source: `resume/Sutej_Yadavanahalli_Manjunath_Resume.tex` (build with `pdflatex`)
- Project visuals: `src/assets/projects/` (real screenshots and CLI output from each project's repository, plus pipeline diagrams; Jaanch's repository is private)
- Social preview image: `public/og-image.png`
- SEO metadata and structured data: `index.html`, `public/robots.txt`, `public/sitemap.xml`
- Redirects and headers: `vercel.json` (the old resume path redirects to the new PDF)

## Design

The portfolio was designed and implemented with a lightweight, responsive approach without relying on a UI framework.

Key implementation details include:

- Responsive layouts for desktop and mobile
- Native system font stack, with monochrome technology icons from `simple-icons`
- Reusable design tokens and accent styling in `src/index.css`
- Short scroll-based reveals using `IntersectionObserver`, turned off under `prefers-reduced-motion`
- Skip link, visible keyboard focus and WCAG AA color contrast (checked with axe)
- Lightweight client-side implementation without additional animation or 3D libraries

## Deployment

The application can be deployed on platforms that support Vite applications, including Vercel and Netlify.

Production configuration:

```text
Build command: npm run build
Output directory: dist
```

## Author

**Sutej Yadavanahalli Manjunath**

Software Engineer

[LinkedIn](https://www.linkedin.com/in/sutej-ym/) · [GitHub](https://github.com/sutejym122)
