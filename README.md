# OfferForge Resume Studio

A static resume and cover-letter builder that can be hosted on Cloudflare Pages, Netlify, GitHub Pages, or any static host.

## Launch steps

1. Replace the checkout URL in `index.html` with a Stripe Payment Link, Gumroad product URL, or Lemon Squeezy checkout.
2. Package the paid offer as editable templates, checklists, and example outputs.
3. Host this folder as a static site.
4. Drive traffic with short posts, job seeker communities, and niche landing pages for specific roles.
5. Upgrade the matched jobs section with a live jobs API when you are ready to move beyond search links.

## Files

- `index.html` - product page and builder UI
- `styles.css` - responsive visual design
- `script.js` - local browser generator
- `assets/hero-resume-workspace.png` - generated hero image

## Job matching

The first version generates search links for Google Jobs, LinkedIn, Indeed, and Wellfound from the user's target role, skills, and location. This avoids scraping issues and keeps the site static-host friendly.
