# Om Sudhamsh · Portfolio

A responsive Next.js 16 and React 19 portfolio with Motion transitions, local fonts, a Markdown blog, and an owner dashboard at `/admin`. Node.js and SQLite store changes for all visitors.

## Update an existing Windows installation

Stop the development server with Ctrl+C. Back up your project first, including `.runtime` and `.env.local`. Extract the contents of this ZIP into `C:\Users\omsud\portfolio` and replace matching project files. Keep the existing `.runtime` folder and `.env.local` in place. The archive excludes both. Double-click `Start-Portfolio.cmd` and open the site.

When the database first opens, the update adds six projects, attaches live previews, and adds the external writing links. It removes the posts with the slugs `static-content-systems`, `designing-interfaces-around-rag` and `writing-while-building`. It preserves a copy of the previous content in the SQLite table `before_v2`. This runs once. Restoring an old JSON export can undo these content updates.

## Windows quick start

Extract the ZIP into an empty folder at `C:\Users\omsud\portfolio`. Install Node.js 24 LTS and double-click `Start-Portfolio.cmd`. Leave its window open while using http://localhost:3000 and http://localhost:3000/admin. Your private admin password is saved in `.env.local`. The first run requires internet for npm. If dependencies change, run `npm.cmd ci` again.

## Project structure

- `app/` contains the public pages, admin dashboard and API endpoints under `app/api/`.
- `components/` contains reusable UI and transitions.
- `lib/` handles authentication, validation and SQLite.
- `data/` holds the initial content. The live database is created in `.runtime/`.
- `public/assets/` contains the original images and resume.
- `scripts/` contains password setup and integration tests.

## Start on a computer

Install Node.js 24 LTS with npm. Unzip the project, open a terminal inside the folder containing `package.json`, then run these commands.

```sh
npm ci
npm run setup
npm run dev
```

Open [the portfolio](http://localhost:3000) or [the admin page](http://localhost:3000/admin). The setup command prints a random admin password once and saves it in the private file `.env.local`. Keep this password in your password manager. If you already have that file, setup will leave it alone. You can set a new `ADMIN_PASSWORD` in it and restart the app. The previous Clerk credentials belong to the old site.

For a production build, stop the development server, then run the following.

```sh
npm run build
npm test
npm start
```

Tests use a temporary database and start a server on localhost port 3328. Use the TEST_PORT environment variable to select a different free port.

## Publish with live editing

GitHub Pages can serve static files only. This application requires one long-running Node.js 24 service with a persistent writable local disk. It works at the domain root. The ZIP does not change the existing GitHub Pages site.

1. Upload the project to a Node.js host with a persistent disk. Keep `.env.local` and your live database private.
2. Set the build command to `npm ci && npm run build` and the start command to `npm start`. Next.js reads the host's PORT environment variable.
3. Mount the persistent disk at a private path such as `/data`. Set `DATA_DIR=/data` on the host. Keep this directory outside `public`. Use a single instance with this SQLite database.
4. Set `ADMIN_PASSWORD` as a secret in your host settings. Use a unique, randomly generated password with at least 16 characters. Without this setting, the public pages still work and sign-in is disabled.
5. Enable HTTPS. Configure any reverse proxy to pass the public host, enforce request limits and allow uploads up to 12 MB. Avoid caching HTML or API responses at the proxy. Check the gallery, résumé, article URLs and a test draft before changing any public links.
6. Open `https://YOUR-DOMAIN/admin` on your phone. Sessions last eight hours. Rotating the password and restarting invalidates existing sessions.

## Manage the site

- Select a section in the sidebar or the menu on a phone. Use **New**, **Edit**, the up and down arrows, or the trash button. Deletion asks for confirmation. For single sections such as Profile, edit the existing record.
- Under **Articles**, create a post or import a Markdown file. Add a title, date, excerpt, and body. Leave the slug and reading time empty to calculate them. Preview, then save a draft or publish. A published post can move back to drafts. Keep the slug stable to preserve incoming links. Public listings sort by date. A future date does not schedule publishing.
- Under **Work**, choose a domain and optionally upload a preview or mark a project as Core Project or Latest. Use **LinkedIn articles** for external article titles and URLs and **Writing profiles** for the two publication links. **Articles** manages locally hosted Markdown posts.
- The contact page shows email plus the LinkedIn and Twitter / X entries from Social links. Keep those labels when editing the URLs. Other profiles remain available elsewhere on the site.
- Under **Profile** and **Gallery**, upload images or use public image URLs. Use a PDF for the résumé. Uploaded files have public URLs, so only upload public material. Files are stored immediately. Deleting an entry removes it from the list and retains uploaded bytes so older backups can still reference them.
- **Export JSON** saves the content, drafts and file links. **Import JSON** restores matching sections after confirmation. For a full backup, stop the app and copy the entire DATA_DIR including any SQLite sidecar files to private storage. Restore it with the app stopped. Change the admin password after restoring an older database.
- If another tab saved a newer revision, the dashboard blocks an overwrite. Copy unsaved work, reload and apply the edit again.

## Migration notes

The seed in `data/portfolio.json` contains the public content from [the original site](https://omsudhamsh.github.io/), including the retained RAG article, plus the six new projects, 14 LinkedIn articles and two writing profiles. The original images and résumé are in `public/assets`. On first access the server creates `portfolio.sqlite` in DATA_DIR or the local `.runtime` folder. Later changes use the database. A rebuild preserves the database when the host keeps the disk.

The original site used different handles for the three coding cards and their corresponding social links. Both sets are preserved under Coding profiles and Social links. The redesigned home page uses the coding card handles. The introduction and project copy follow the original site's runtime content.

Old links such as `/admin.html`, `/blog/?post=how-RAG-works` and homepage section hashes remain supported when this app serves the same domain. Existing links on the old domain continue to reach the old site until it is redirected.

Content saved only in a previous browser was unavailable during migration. Open the previous admin in the same browser and export any private drafts as Markdown. Import them individually through **Articles → New article → Import Markdown**, check the fields and save. For other local changes, first export a new JSON backup. The editor also accepts compatible sections from the old portfolio JSON. Replace any legacy embedded data URLs with uploaded files or public URLs.

The visual design follows the dark bento layout of aashuu.me. The illustrations, paper plane and OS mark were created for this project. The site uses Geist, Geist Mono, Mrs Saint Delafield, Lucide and Simple Icons. The font and icon package licenses are distributed with the npm packages.
