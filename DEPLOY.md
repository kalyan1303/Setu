# Putting the Setu website online

This folder is the complete website. It is plain HTML, so there is nothing to build. The installer is
already inside `downloads\`, so the Download button works as soon as the site is live.

## Option A: Netlify, drag and drop (about 2 minutes, recommended)

1. Go to https://app.netlify.com/drop and sign in (a free account is enough; GitHub or email sign-in works).
2. Drag this whole `website` folder onto the page.
3. Wait for the upload to finish (the installer is about 70 MB). Netlify gives you an address like
   `https://random-name-123.netlify.app`.
4. Optional: **Site configuration → Change site name** to get `https://setu-app.netlify.app` or similar.
   Under **Domain management** you can attach your own domain (for example `getsetu.com`).

To publish a new version later: open the site in Netlify, go to **Deploys**, and drag the updated folder
onto the "Need to update your site?" area.

## Option B: Vercel

Vercel needs either GitHub or its command-line tool:

- **Command line**: install Node.js, open a terminal in this folder, run `npx vercel` and answer the
  questions, then `npx vercel --prod`.
- **GitHub**: put this folder in a GitHub repository, then at https://vercel.com/new import that repository
  (framework preset: *Other*, no build command, output directory: `.`).

Vercel's free plan allows deployments up to 100 MB, which this site (about 75 MB) fits.

## If the installer upload fails or you outgrow free bandwidth: GitHub Releases

Netlify recommends keeping single files small, and free hosting plans have monthly transfer limits
(each download is about 70 MB). GitHub Releases is built for app downloads:

1. Create a public repository on GitHub, for example `setu-releases`.
2. **Releases → Draft a new release**, tag `v1.0.0`, attach `Setu-Setup-1.0.0.exe` (and the portable zip if
   you like), and publish.
3. Right-click the attached file, copy its link. It looks like
   `https://github.com/<you>/setu-releases/releases/download/v1.0.0/Setu-Setup-1.0.0.exe`.
4. In `config.js`, set `installerUrl` to that link (and `portableZipUrl` for the zip), delete the
   `downloads` folder, and deploy the site again.

## Releasing a new version of Setu

1. Raise `<Version>` in `Setu.Server\Setu.Server.csproj` and run `Make-Setu-App.cmd`.
2. Put the new `Setu-Setup-x.y.z.exe` in `downloads\` (or a new GitHub release).
3. Get its checksum in PowerShell: `Get-FileHash .\Setu-Setup-x.y.z.exe`
4. In `config.js`, update `version`, `installerUrl`, `installerSize` and `installerSha256`.
5. In `latest.json`, update `version`, `notes`, and set `url` to the full https link of the new installer.
6. Deploy the folder again.

## In-app update check

Once the site is live, open Setu → click **Setu** (top left) → **Updates**, and enter
`https://<your-site-address>/latest.json`. Setu will then tell you and your users when a newer version
is published. Give users this address too, or ask me to build it into the next version so they don't
have to type it.

## What's in the folder

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `script.js` | The home page |
| `config.js` | Version, download link, size, checksum, contact email: edit here when you release |
| `privacy.html` | Privacy page (what the app and the site do with data) |
| `404.html` | Shown for unknown addresses |
| `latest.json` | Update feed read by Setu's **Check now** button |
| `assets/` | Logo, screenshots and the social-sharing image |
| `downloads/` | The installer |
| `netlify.toml`, `vercel.json` | Security headers and download settings for each host |
