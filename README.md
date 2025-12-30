# Astro v5 + shadcn/ui + Tailwind CSS v4 + Biome Template

A minimal, fast starter combining Astro's performance, shadcn/ui components, Tailwind CSS v4, and Biome for linting/formatting.

## Features

- **Astro v5** - Fast and static sites
- **Tailwind CSS v4** - Rapidly design websites with CSS-utility approach
- **shadcn/ui** - A few pre-installed components
- **Biome** - Fast linting & formatting
- **React 19** - For interactive components
- **SEO ready** - Meta tags, OG tags, canonical URLs configured
- **pnpm** - Fast, disk-efficient package manager

## Quick Start

```bash
# Clone
git clone https://github.com/luciovilla/astro-template.git
cd astro-template

# Setup Node (uses .nvmrc)
nvm use

# Enable pnpm
corepack enable

# Install
pnpm install

# Dev
pnpm dev
```

## Commands

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start dev server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Check code with Biome |
| `pnpm lint:fix` | Fix lint errors |
| `pnpm format` | Format code |
| `pnpm check` | Run Astro's diagnostics check  |
## Project Structure

```
src/
├── assets/         # Static assets (SVGs, images)
├── components/
│   └── ui/         # Shadcn components
├── hooks/          # Hooks
├── layouts/        # Page layouts
├── lib/            # Utilities
├── pages/          # Routes
└── styles/         # Global CSS
```

## Adding more shadcn/ui components

Explore [shadcn/ui site](https://ui.shadcn.com/) and find more components to add there (includes instructions).

## Recommended VSCode Extensions

Install recommended extensions when prompted, or manually:
- [Astro](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode)
- [Tailwind CSS IntelliSense](https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss)
- [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)

## Docs

- [Astro](https://docs.astro.build)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS v4](https://tailwindcss.com/docs)
- [Biome](https://biomejs.dev)


## License

MIT

## Notes

> This has been my go-to setup for most of my projects and finally made a template mostly for myself but available for anyone to use.
