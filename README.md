# AI Local Boost — Website Kit

This is a ready-to-use responsive website built with HTML, Bootstrap 5, vanilla JS and custom CSS. Designed to present your local AI services (cafes & restaurants).

## Included files
- `index.html` — main landing page
- `css/style.css` — styles (light + dark theme)
- `js/main.js` — initialization & small interactions
- `blueprint.html` — sample "AI Branding Blueprint" lead magnet
- `assets/` — placeholder images & icons
- `README.md` — this file

## How to open locally
1. Unzip the package.
2. Open `index.html` in your browser (double click) — it works locally.

## Deployment
### GitHub Pages
1. Create a new repo and push the files.
2. In repo settings -> Pages -> Select `main` branch and `/ (root)` folder.
3. Save — site will be available at `https://<username>.github.io/<repo>/`.

### Netlify / Vercel
1. Connect your repo to Netlify or Vercel.
2. Deploy — these platforms auto-detect static site and serve it.

## Configure contact / forms
- The contact form currently uses a demo JS handler.
- To enable email-based form handling, use Formspree:
  1. Create a Formspree form and copy the form endpoint URL.
  2. Replace `handleContact` with a fetch POST to Formspree endpoint or set the form `action`.
- To integrate with WhatsApp, change the `whatsapp` number in `js/main.js` init or call `initSite({whatsapp:'+9198...'})`.

## How to update content
- Change business name, hero text or phone in `js/main.js` or call `initSite()` with your config.
- Replace placeholder images in `assets/` with real images (webp or jpg recommended).
- Update pricing or text in `index.html`.

## Optimization tips
- Convert images to webp and serve modern formats.
- Minify CSS/JS for production.
- Use a CDN for assets for faster load.

## License & credits
Built for "AI Local Boost" demo. Use and modify freely.

