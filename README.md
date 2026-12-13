# For My Love · A Promise for Always

A dark, cinematic love-letter website made with plain HTML, CSS and JavaScript. It includes the supplied portrait and piano-and-strings MP3.

## Music autoplay note

The page attempts to start the soundtrack with sound as soon as it loads. Some browsers block audible autoplay until the visitor interacts with the page. When that happens, the page displays a small prompt and starts the music on the first tap, click or key press. The play button remains available at all times. No website can override a browser's autoplay permissions.

## Preview locally

Open `index.html` in a browser. For the most reliable preview, serve the folder with a local web server rather than opening it as a `file://` URL.

## Publish with GitHub Pages

1. Create a new GitHub repository.
2. Upload **all files and folders inside this project** to the repository root. Keep the `assets` folder beside `index.html`.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and the `/(root)` folder, then save.
6. Open the URL shown in the Pages section after deployment completes. GitHub Pages will build the site using `_config.yml`.

This project uses GitHub Pages’ standard Jekyll build with the included `_config.yml`. No special bypass file or build tools are required.

## Files

- `_config.yml` — standard GitHub Pages / Jekyll site configuration
- `index.html` — page content and structure
- `styles.css` — responsive dark styling
- `script.js` — autoplay attempt, browser fallback and music controls
- `assets/her-portrait.webp` — optimized portrait used by modern browsers
- `assets/her-portrait.png` — original portrait fallback
- `assets/hymn-to-the-sea.mp3` — supplied music track

Only publish the music if you have permission to share it publicly. A public GitHub repository makes the portrait and audio files publicly accessible too.
