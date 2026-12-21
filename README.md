# evanwalter.dev

Personal site for writing, projects, and a concise professional overview.

Built to be simple, readable, and content-first—no heavy framework around content, no marketing pages, and no unnecessary complexity.

## Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS
- shadcn/ui

## Design

The default theme is Harbor Night, the palette from my [dotfiles](https://github.com/evwalt/dotfiles), with a light companion. Colors live in `app/globals.css`. Pages are checked against WCAG 2.2 AA in Chrome, Firefox, and WebKit.

## Writing

Articles are Markdown files in `content/writing`. Set `unlisted: true` to keep one off the Writing page and out of search.

## Local development

```sh
npm install
npm run dev
```
