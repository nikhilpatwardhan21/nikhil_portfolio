# Nikhil Patwardhan | Portfolio

Open the folder containing package.json in VS Code. Use Node.js 22 LTS or newer with npm. In the terminal run

```powershell
npm.cmd ci
npm.cmd run dev
```

Open the local URL printed by Vite. Use Ctrl+C to stop it. After the initial install, only the second command is needed.

## Editing the site

- Edit data.ts for biography, links, projects, experience, education and certifications.
- Edit main.tsx for page structure, Widgets.tsx for contact and terminal, Details.tsx for the interactive demo and stack logos, Orb.tsx for the particle graphic and style.css and editorial.css for styling. Artwork is in public. Technology logos are from Simple Icons. The approval demo runs entirely in your browser.
- The illustrations are conceptual. Project details are local because individual repository and demo URLs were unavailable.
- The contact form opens a mail draft. It does not store or send messages.
- Before pushing to a public repository or deploying, review public/resume.pdf. It contains a phone number. To keep it private, replace that file with a redacted PDF using the same filename before committing. Check that the current role and dates are up to date.

## Build and preview

```powershell
npm.cmd run build
npm.cmd run preview
```

The production files are generated in dist. Serve them over HTTP.

## GitHub and Vercel

After reviewing the PDF, initialize a repository in this folder using VS Code Source Control. Review staged files, commit and choose Publish to GitHub. Keep node_modules, dist and secrets out of Git. In Vercel, import the repository and choose the Vite preset. Set the build command to npm run build and the output folder to dist. No environment variables are needed. Deploy when ready.



## Project links and images

The two featured images are public homepage captures from https://acadmea.com/ and https://bestoclinic.com/. They show the products as publicly presented. The logo is from https://bestowalsystems.com/apple-touch-icon.png. Edurekha uses an initial. The three other links point to public repositories in the résumé GitHub account. The architecture diagrams summarize the résumé. The original headshot is stored in public/nikhil.jpg.
