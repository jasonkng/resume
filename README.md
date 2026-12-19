# Jason Kng’s portfolio

[Live website](https://jasonkng.github.io/resume/)

A compact Angular portfolio with expandable projects and a short career timeline. Keep the full résumé, personal phone number and private documents out of the repository and build.

## Editing

- Edit the project summaries, results and technologies in `src/app/data/portfolio.ts`.
- The public contact links and timeline are in `src/app/data/resume.data.ts`.
- The introduction, inline Singapore illustration and footer are in `src/app/app.html`.
- Use `src/styles.css` for layout and motion. The social preview is `public/social.png`.

## Development

Use Node 24, then run `npm ci` and `npm start`. Test with `npm test -- --watch=false` and build with `npm run build -- --base-href /resume/`. The GitHub Pages workflow tests and deploys each push to main.
