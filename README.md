# Megha Mohan | Portfolio

A static, interactive miniature workspace portfolio. Scroll to follow the guided tour, or select objects directly. Each section has persistent Previous and Next buttons and Back to studio; the larger bottom navigation provides direct section access. AWS, Titan and UEA are separate consecutive tour stops and their pins can also be clicked individually. Every visible workspace object remains clickable during focused scenes; Back to studio restores the full workspace to reach offscreen objects. Direct selections animate straight to the destination. The visuals are image-based, with 2.5D camera transforms, not a real-time 3D engine. No framework, npm dependencies, API keys or build step are required.

## Preview

Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Add your CV

Put the PDF you want to publish at **`assets/resume.pdf`** (exact spelling and lowercase). The hosted site checks for this file and enables the CV download button when it exists. Until then, the button offers a CV request by email. Test using the local HTTP server rather than opening the file directly. Only publish a CV you are comfortable making public.

## Upload to GitHub Pages

1. Extract the ZIP. The files in this folder are the website root: `index.html`, `styles.css`, `app.js`, `data.js`, `assets/` and `.nojekyll`.
2. Back up your existing portfolio or work on a new branch first. If replacing the old Vite site, retain your Git history but remove old application files and any obsolete deployment workflow after review.
3. Copy the new files into your repository root. Add your CV at the path above. Commit all the files, including `.nojekyll`.
4. On GitHub, open your repository Settings > Pages. Choose **Deploy from a branch**, then select the branch containing this site (usually `main`), and **/(root)**. Save.
5. After the Pages deployment succeeds, open the URL displayed in Settings > Pages. For the existing `megha-portfolio` repository, the usual project URL is https://meghamohan52021.github.io/megha-portfolio/.

All asset references are relative, so the site works under a repository subpath or on a custom domain. No need to run `npm install` or `npm run build`.

## Files

- `index.html`: scene hotspots and page structure
- `styles.css`: layout, materials-inspired UI, responsive styling
- `app.js`: scroll camera, parallax, hotspot interactions and content
- `data.js`: projects, experiences, education and modules, skills and certification links from the existing portfolio
- `assets/workspace.webp`: optimised approved artwork with a single certificate and phone showing 11:11
- `assets/resume.pdf`: add your own before publishing (not included)

## Updating content

Edit the arrays in `data.js` to update projects, experience, skills or certificates. Contact links and CV behaviour are in `app.js`. The graduation cap opens a dedicated education scene, including modules and classification, while books open technical skills. The scene hotspot positions are defined in `index.html`; camera positions are in the `scenes` array in `app.js`.

## Verification

JavaScript syntax, navigation state, project filtering, certificate content and return-to-home logic were checked. Review the final visual behaviour on your desktop and phone before publishing, as browser rendering could not be tested in the authoring environment.
