# Spencer Blanchard — GitHub Pages website

A standalone static recreation of the public Wix site inspected on November 13, 2026 (Pacific time). No Wix account, build step, npm packages, database, or framework is needed to run it.

## Files

| File or folder | Purpose |
| --- | --- |
| `index.html` | Home page, video background, About Me, and eight project posters |
| `css/styles.css` | Shared desktop and mobile layout, colors, typography, and spacing |
| `js/main.js` | Mobile menu, background pause button, reduced-motion handling, and pausing other reels |
| `demo-reel/index.html` | Four video reels and the complete technical breakdown |
| `general-8/index.html` | Compositing-only reel page, preserving the existing route |
| `general-1/index.html` | Generalist-only reel page, preserving the existing route |
| `general-1-1/index.html` | Technical-only reel page, preserving the existing route |
| `blog-1/index.html` | Blog listing |
| `post/<post-name>/index.html` | The three full blog posts |
| `assets/images/` | Local headshot, posters, reel thumbnails, blog photographs, and original GIF animations |
| `assets/videos/` | Local MP4 reels, home background, and blog demonstration |
| `assets/media-sources.json` | Record of the public source URLs for copied media; it is not used by the site |
| `favicon.ico` and `assets/icons/` | Komodo dragon browser-tab icons and Apple touch icon |
| `.nojekyll` | Tells GitHub Pages to publish the static files directly |
| `CNAME.example` | Optional custom-domain file; rename only when configuring the domain |
| `404.html` | Basic missing-page fallback |

Each page has its own HTML so it can load directly without JavaScript routing. Directory indexes preserve the site's existing public paths. Asset links are relative, so normal pages work on either a user site or a repository project site.

## Preview on your computer

Open `index.html` in a browser. For a more accurate preview, open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`. On Windows, `py -m http.server 8000` also works if Python is installed.

## Publish on GitHub Pages

1. Create a public GitHub repository. For your main personal site, name it `YOUR-USERNAME.github.io`, replacing `YOUR-USERNAME` with your actual GitHub username.
2. Clone the repository with GitHub Desktop or Git.
3. Extract this ZIP and copy its **contents** into the repository folder. `index.html`, `css`, and `assets` must be at the repository root. Do not upload the ZIP itself, and do not place the site inside another enclosing folder.
4. Commit and push the files. Use GitHub Desktop or Git: some videos exceed GitHub's 25 MiB browser-upload limit. Every included file is below the regular 100 MiB Git file limit.
5. On GitHub, open the repository's **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**, then select **main** and **/ (root)** and save.
7. Wait for the Pages deployment to complete, then open the URL GitHub shows on that page.

No GitHub Actions workflow is necessary. If you choose a repository name other than `YOUR-USERNAME.github.io`, GitHub will normally publish it under `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/` instead. The basic 404 fallback's relative links may not resolve when a missing URL is nested; the normal pages are independent of that fallback.

## Keep spencerblanchardvfx.com

The domain and the Wix hosting subscription are separate. Confirm where the domain is registered and how renewal is paid before changing your Wix services.

1. First test the GitHub Pages version using the GitHub URL.
2. In **Settings → Pages → Custom domain**, enter `www.spencerblanchardvfx.com` and save. For branch publishing, GitHub normally creates the `CNAME` file for you. `CNAME.example` contains the same value if needed; it has no effect until renamed to `CNAME`.
3. At your DNS provider, change the `www` CNAME record to `YOUR-USERNAME.github.io` (without `https://` or a repository path).
4. To serve the bare domain too, configure the apex domain's A records using GitHub's current documented IP addresses. Check the official custom-domain guide below before editing DNS.
5. Once GitHub verifies DNS and provides the certificate, enable **Enforce HTTPS**.
6. Test both domain forms, every reel, blog images, and external video links. Only then discontinue Wix website hosting if you no longer need it. Retain domain registration/renewal.

Nothing in this package has changed your DNS, published a repository, or canceled Wix.

## Update the website

- **Home text:** edit `index.html`.
- **Look and layout:** edit `css/styles.css`.
- **Reels:** replace the corresponding MP4 in `assets/videos/`, keeping its filename. The four reels use standard HTML video controls instead of Wix's player. Copies use the available public playback encodes (most are 720p; the animation reel is 1920 × 816); replace them with your preferred final exports if desired.
- **Reel cover images:** change the `poster` attribute in the relevant HTML video tags. The main reel page and the individual reel page each contain their own video markup.
- **Blog posts:** edit the HTML under `post/`; add a card in `blog-1/index.html` for a new post.
- **Add your resume:** the inspected pages did not expose a resume PDF. Put your actual PDF at `assets/documents/Spencer-Blanchard-Resume.pdf`, then add a link on the home page, for example:

```html
<a href="assets/documents/Spencer-Blanchard-Resume.pdf" target="_blank" rel="noopener">View resume</a>
```

## Migration notes

- The About Me text highlights professional experience, including Industrial Light & Magic, with a shorter reference to the Computer Science degree.
- The dark navigation bar, home video, white About Me and projects sections, black reel page, and blog content were recreated with maintainable CSS. Wix's exact fonts, player overlays, and layout engine are not included, so this is a close visual recreation rather than a pixel-exact export.
- All site-owned images, GIFs, and videos referenced by these pages are local copies. The behind-the-scenes YouTube embed and outgoing project/video/article links still need an internet connection.
- The blog is static. Wix comments, likes, view counts, member accounts, Wix analytics, and Wix editing tools are not reproduced. No contact form was present in the inspected pages.
- Images and original animated GIFs make the complete package about 293 MB. They are lazy-loaded where appropriate. For a high-traffic portfolio, a later optimization could replace large GIFs with compressed video and host reels on a video service.
- The home background is muted and has a pause button; reduced-motion preferences pause it. Other video playback uses browser controls.

## Official references

- [Create a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configure the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [Manage a custom domain](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [GitHub file-size limits](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github)
