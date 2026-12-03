# Next.js starter

Next.js App Router, Tailwind CSS, and TypeScript, with Clerk for email and password sign-in.

## Features

- Next.js with the App Router
- TypeScript
- Tailwind CSS
- Clerk sign-in, sign-up, sign-out, and account management
- Environment variables validated with Zod
- Oxlint and Oxfmt
- Lefthook and Commitlint
- SEO metadata, sitemap, and robots.txt
- Dependabot

## Requirements

- Node.js 24+ and npm

If you use nvm, run `nvm use` from the project root. Run `nvm install` first if Node 24 is missing.

## Getting started

```shell
npm install
npm run dev
```

Open http://localhost:3000.

### Authentication

Create a Clerk application and put these values in `.env.local`:

```shell
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_pub_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

`.env` already contains placeholders. `.env.local` overrides them and is not committed.

## Project structure

```shell
.
├── .github          # GitHub Actions
├── public           # Static assets
├── src
│   ├── app          # App Router pages
│   ├── components
│   ├── libs         # Environment validation
│   ├── styles
│   ├── templates
│   └── utils
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Scripts

- `npm run dev` starts the app
- `npm run build` and `npm run build-local` create a production build
- `npm run start` serves that build
- `npm run lint` and `npm run lint:fix` run Oxlint
- `npm run check:types` runs the TypeScript compiler

## Commit messages

Commits follow [Conventional Commits](https://www.conventionalcommits.org/). Example: `feat: add login page`.

| Type | Description |
| --- | --- |
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation |
| `style` | Formatting only |
| `refactor` | Restructuring without behavior changes |
| `perf` | Performance |
| `test` | Tests |
| `build` | Build system |
| `ci` | CI configuration |
| `chore` | Maintenance |
| `revert` | Reverts a previous commit |

## License

MIT. See [LICENSE](LICENSE).
