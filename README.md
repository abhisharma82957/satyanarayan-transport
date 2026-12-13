# Styanarayan Transport

## Start locally
1. Install Node.js 20+.
2. Open this folder in VS Code and run `npm install`.
3. Copy `.env.example` to `.env.local` and replace the example URL with your real domain (or use localhost for testing).
4. Run `npm run dev`, then open http://localhost:3000.
5. Run `npm run build` before deployment.

## Vercel
Push this folder to GitHub, import the repository in Vercel, and set NEXT_PUBLIC_SITE_URL to your final HTTPS domain. Redeploy after changing the variable. Submit /sitemap.xml in Google Search Console after verifying the domain.

## Add a blog
Copy an existing JSON file inside content/blog. Change slug (unique lowercase hyphenated), title, date (YYYY-MM-DD), description (150–160 characters), and sections (heading and text). Save, commit and redeploy. The blog index, article route and sitemap update automatically. No database or CMS is required.

## Business notes
The website is an enquiry site, not a live booking marketplace. Forms open WhatsApp with a prefilled message; the visitor must send it. No database, payments, carrier verification system or live availability is implemented. City pages describe enquiry coverage, not physical branches. Confirm actual coverage, contact details, privacy policy and applicable registration requirements before publishing. Keyword choices are based on search intent, not verified search-volume research. Indexing and rankings are not guaranteed. Add original route information and verified business details over time.
