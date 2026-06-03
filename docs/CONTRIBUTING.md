# Contributing

Thanks for contributing! This document covers how to set up the project locally and some conventions we follow.

Local setup

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

Code style

- Use TypeScript where types exist.
- Keep components small and focused.
- Place shared utilities in `src/lib/`.
- CSS is in `src/styles/backstrap.css`. Prefer using CSS variables defined at the top of the file for colors and surfaces.

Pull requests

- Open an issue first for larger features.
- Create small, focused PRs.
- Include a short description and test steps.

Commit messages

- Use imperative style: "Add form validation", "Fix sidebar styles".

Testing and linting

- This starter does not include a full test suite by default. Add tests alongside features when practical.

Maintainers

- If you're unsure about design or UX changes, propose in an issue or discuss in the PR description.
