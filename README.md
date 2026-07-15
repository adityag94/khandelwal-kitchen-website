# The Khandelwal's Kitchen — Website

A static one-page website for **The Khandelwal's Kitchen** (Hilversum, Netherlands), built from the restaurant's PDF menu brochure. Plain HTML/CSS/JS — no build step, no dependencies.

## Structure

```
khandelwal-kitchen-website/
├── index.html      # all page content (hero, menu sections, contact)
├── css/style.css   # styling (orange/cream palette matching the brochure)
├── js/script.js    # mobile nav toggle, live menu search, active-category highlight, back-to-top
└── README.md
```

## Preview locally

Any static file server works. From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in a browser. (Opening `index.html` directly by double-clicking also works, but a local server is closer to how it'll behave once published.)

## Editing the menu

All menu content lives directly in `index.html` inside `<section class="menu-section" id="...">` blocks, one per category (Chatpata Adda, Paneer Corner, Rajasthani Special, Veg Mains, Breads, Rice, Raita, Thalis, Mini Meal, Desserts). Each dish is an `<article class="dish">` with a name, price, description, and dietary tag emoji (🌾 gluten, 🌿 lentils/pulses, 🌶️ spices, 🥜 nuts, 🥛 dairy, 🌱 vegan). Add/remove/edit dishes by copying an existing `<article>` block.

---

## Publishing with GitHub Pages

These steps take the site from this local folder to a live public URL, assuming you don't already have a GitHub repo for it.

### 1. Create a GitHub repository

1. Go to https://github.com/new
2. Name it, e.g. `khandelwal-kitchen-website`
3. Leave it **empty** (no README/gitignore — you already have local files)
4. Click **Create repository** and copy the repo URL it shows you (e.g. `https://github.com/<your-username>/khandelwal-kitchen-website.git`)

### 2. Push this project to GitHub

From this folder (`khandelwal-kitchen-website/`):

```bash
git init
git add .
git commit -m "Initial website for The Khandelwal's Kitchen"
git branch -M main
git remote add origin https://github.com/<your-username>/khandelwal-kitchen-website.git
git push -u origin main
```

### 3. Enable GitHub Pages

1. On GitHub, open your new repo
2. Go to **Settings → Pages** (left sidebar)
3. Under **Build and deployment → Source**, choose **Deploy from a branch**
4. Under **Branch**, select `main` and folder `/ (root)`, then **Save**
5. Wait ~1 minute; GitHub will show a banner with your live URL, typically:
   ```
   https://<your-username>.github.io/khandelwal-kitchen-website/
   ```

### 4. Verify

Open the URL from step 3 in a browser and check the menu, links, and mobile view (resize the window or use dev tools' device toolbar).

### 5. (Optional) Custom domain

If you own a domain (e.g. `khandelwalskitchen.nl`):

1. In **Settings → Pages → Custom domain**, enter the domain and save — this creates a `CNAME` file in the repo
2. At your domain registrar/DNS provider, add:
   - An `A` record pointing `@` to GitHub Pages' IPs: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - A `CNAME` record pointing `www` to `<your-username>.github.io`
3. Wait for DNS to propagate (can take up to 24h), then back in **Settings → Pages**, enable **Enforce HTTPS** once the certificate is issued

### Making future updates

After editing files locally:

```bash
git add .
git commit -m "Update menu"
git push
```

GitHub Pages redeploys automatically within a minute or two.
