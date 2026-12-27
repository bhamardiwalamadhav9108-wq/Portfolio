# Madhav Bhamardiwala Portfolio

A React and TypeScript portfolio for work and explorations across business development, software, applied AI, automation, digital commerce, and publishing.

The site labels projects by stage and links to public source repositories or previews when available. A live website, a development project, a prototype, and a concept are presented as different things.

## Portfolio sections

- **Home:** Professional introduction, project stages, and selected work.
- **About:** Working principles and the relationship between business context and technical choices.
- **Capabilities:** Areas of work and technologies represented in linked projects.
- **Projects:** Featured case studies and a searchable, filterable project library.
- **Background:** Independent project work. Formal employment and education details are omitted until confirmed.
- **Research:** Personal technical questions with context, approach, limitations, and next steps.
- **Venture & Product Notes:** A live project, a pre-launch storefront, a software prototype, and an early business concept.
- **Contact:** Email, LinkedIn, and a WhatsApp message draft.

## Content organization

- `src/data/profile.ts` contains shared positioning, capabilities, and the independent-work summary.
- `src/data/projects.ts` is the source for project descriptions, technologies, stages, source links, and detail views.
- `src/data/editorialContent.ts` contains research notes and venture-stage summaries derived from the project records.
- `src/data/navigation.ts` contains navigation and contact destinations.
- `index.html` contains the page title, search and sharing metadata, canonical URL, and Person structured data.

Projects without code, documentation, or a distinct contribution are not included in the visible project library. Internal and conceptual work is labelled by stage and by the evidence available.

## Technology

| Area | Tools |
|---|---|
| UI | React 19, TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 and local design tokens |
| Graphics | Canvas 2D background animation and SVG project artwork |
| Interaction audio | Web Audio API |
| Icons | Lucide React and local SVG icons |

## Local development

Install dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Run the configured linter:

```bash
npm run lint
```

## Deployment

`netlify.toml` contains the Netlify build configuration and `public/_redirects` supplies the single-page application fallback. Review the configured canonical and social URLs in `index.html` when changing the public domain.
