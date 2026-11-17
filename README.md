# Francisco Moreira — Portfolio Website (React + TypeScript + Vite)

Interactive engineering portfolio tailored around your **three CV tracks** (`Full-Stack & Systems`, `C# / .NET Systems`, and `Unity & Graphics`) and **three switchable visual aesthetics** (`Obsidian Shader`, `Systems Blueprint`, and `Editorial Paper`).

## Features
- **Role Lens Switcher (`?track=fullstack | dotnet | unity`):** Dynamically updates the headline, bio, skill highlights, project ordering, experience bullet points, and primary CV PDF download button.
- **Live Aesthetic Switcher (`?theme=voronoi-dark | blueprint | editorial`):** Try 3 visual themes live in the top bar and share any combination via URL.
- **Interactive Voronoi Hero Canvas:** Built as a live homage to your [`p5.voronoi`](https://github.com/Dozed12/p5.voronoi) library and [Voronoi Image Generator](https://assetstore.unity.com/packages/vfx/shaders/voronoi-image-generator-201019) shader, complete with an interactive **Minkowski distance metric toggle** ($L_1$ Manhattan, $L_2$ Euclidean, $L_4$ Minkowski).
- **Direct 3-CV PDF Downloads:** Automatically syncs and serves your three CV PDFs under `/cvs/`.
- **GitHub Pages CI/CD Ready:** Includes [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) for automatic deployment to GitHub Pages on push to `main`.

## Quick Start (Local Development)

```powershell
cd C:\Users\Francisco\Desktop\JobSearch\portfolio
npm install
npm run dev
```

## Deploying to GitHub Pages (`Dozed12.github.io`)

1. Create a new repository on GitHub named **`Dozed12.github.io`** (or any repo name like `portfolio` — `vite.config.ts` uses `base: './'` so both work automatically).
2. In your GitHub repository **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**.
3. Push this `portfolio` folder to `main`:
   ```powershell
   cd C:\Users\Francisco\Desktop\JobSearch\portfolio
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/Dozed12/Dozed12.github.io.git
   git push -u origin main
   ```
