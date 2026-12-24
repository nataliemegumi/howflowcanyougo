# howflowcanyougo

Source code for all things @howflowcanyougo.

The site is built with React, TypeScript and Vite. To update the words on the page, edit `src/content.ts`.

| Command | What it does |
| --- | --- |
| `npm install` | Installs the packages (needed once) |
| `npm run dev` | Runs the site on your computer and updates as you edit |
| `npm test` | Runs the tests |
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Shows the finished build |

`infra/` holds the Terraform for hosting on AWS with S3 and CloudFront.
