# Contributing to Student Portfolio

Thank you for helping make this open-source student portfolio starter better for everyone! Whether you are fixing a typo, improving accessibility, refining UI polish, or enhancing documentation, contributions are welcome.

## Important Guideline for Contributors

This repository is a **generic, open-source starter template**. Please **never** commit personal information (names, colleges, emails, resumes, photos, or private projects) to the main repository. Keep `src/data/portfolio.ts` clean with generic placeholders and well-commented examples.

---

## Step-by-Step Contribution Workflow

### 1. Fork the Repository

Click the **Fork** button at the top-right corner of the GitHub repository page to create your own copy under your GitHub account.

### 2. Clone Your Fork

```bash
git clone https://github.com/<your-username>/student-portfolio.git
cd student-portfolio
```

Add the original repository as `upstream` so you can keep your fork up to date:

```bash
git remote add upstream https://github.com/<original-owner>/student-portfolio.git
```

### 3. Create a Feature Branch

Always work on a descriptive branch rather than `main`:

```bash
git checkout -b feat/improve-project-card-a11y
```

Examples of branch prefixes:
- `feat/...` for new features
- `fix/...` for bug fixes
- `docs/...` for documentation updates
- `style/...` for visual/UI refinements

### 4. Install Dependencies & Make Changes

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser to preview your changes live.

### 5. Run Checks & Tests

Before committing, verify that linting, TypeScript checks, unit tests, and the production build all pass:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

### 6. Commit Your Changes

Use clear, concise commit messages:

```bash
git add .
git commit -m "fix: improve mobile navigation keyboard focus"
```

### 7. Push & Open a Pull Request

Push your branch to your fork:

```bash
git push origin feat/improve-project-card-a11y
```

Then open GitHub, navigate to your fork, and click **Compare & pull request**. Describe:
- What changed and why
- Any visual screenshots (if you modified UI)
- Confirmation that `npm test` and `npm run build` passed

Thank you for contributing!
