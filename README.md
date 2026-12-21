# Meta Minds Primary School — Static Website

A warm, mobile-responsive landing page for **Meta Minds Primary School** (Nursery to Class 5, State Board, Tirupati, Andhra Pradesh), built with pure HTML, CSS, and vanilla JavaScript. Designed for free hosting on **GitHub Pages** and easy content editing via **Pages CMS**.

## Features
- **Zero build step**: `index.html`, `styles.css`, `script.js`, and `content.json` sit directly at the project root.
- **GitHub Pages safe paths**: Uses relative paths (`./images/...`, `./content.json`) so the site works on both `username.github.io/repo-name/` and custom domains.
- **Pages CMS ready**: Includes `.pages.yml` configured with `media` (`input: images`, `output: images`) and structured form fields for `content.json`.
- **Direct-open fallback**: Includes fallback content inside `index.html` and `script.js` so opening `index.html` directly via `file://` renders cleanly without a local server.
- **Mobile-first UX**: Sticky responsive navigation, dismissible announcements banner, tap-to-enlarge gallery lightbox, quick WhatsApp chat button, and embedded Google Map centered on Tirupati.

## Editing Content with Pages CMS
1. Push this repository to GitHub.
2. Open [Pages CMS](https://pagescms.org/) and connect your GitHub repository.
3. Select **School Website Content** to update:
   - Top Announcement Banner
   - Hero text & hero photo
   - Notice Board / Updates list
   - About & Academic programs
   - Facilities & Highlights
   - Photo Gallery images & captions
   - School Timings
   - Admissions steps & Google Form URL
   - Contact details (phone, WhatsApp, email, Tirupati address, Google Maps embed)
4. Uploading images inside Pages CMS automatically stores them in `images/` and links them relatively.

## Replacing Placeholder Assets
- **Logo**: Replace the inline `<svg class="brand-logo">` in `index.html` (navbar and footer) and `./images/logo-mark.svg` (favicon).
- **Google Form link**: Update `contact.formUrl` in `content.json` (or via Pages CMS).
- **Contact info & Map**: Update `contact.phoneDisplay`, `contact.phoneHref`, `contact.whatsappNumber`, `contact.email`, `contact.addressLine1`, `contact.mapEmbedUrl`, and `contact.mapDirectionsUrl`.
- **Photos**: Upload real school photos in Pages CMS or replace the files inside `images/`.

## Hosting on GitHub Pages
1. Go to your GitHub repository → **Settings** → **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select `main` (or your default branch) and `/ (root)`.
4. Click **Save**. Your site will be live shortly!
