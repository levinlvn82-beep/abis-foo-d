# Abi’s Food — Taste Like Home

Website for Abi’s Food (homemade South Indian dishes): team lunch, corporate South Indian lunch orders, small get-togethers, birthday parties and special orders.
Plain HTML, CSS and JavaScript. Nothing to install or build.

## Files
| File | What it is |
|---|---|
| `index.html` | Page structure and text |
| `style.css` | All design and phone/tablet/desktop sizes |
| `script.js` | Logo intro, 3D photo wall, flip cards, gallery, WhatsApp/call buttons, Admin panel |
| `assets/` | All photos and the logo emblem |
| `package.json`, `vercel.json`, `.gitignore` | Preview script, Vercel settings, Git ignore list |

Font (loaded from Google Fonts): Cormorant Garamond is used for everything on the site.

## Change things
- **Phone / WhatsApp / email:** `script.js`, search `DEFC`.
- **Menu items and photos:** `script.js`, the `D0` list (categories: Lunch, Beverages, Special Dishes). Put new photos in `assets/` and add them to the `IMG` list at the top.
- **Without code:** footer → **Admin** (default passcode `abis2026`). Admin edits save only in that browser.
- No prices are shown anywhere; customers call or WhatsApp.

## Deploy: GitHub → Vercel → your .com (free)
1. **GitHub:** create a repository `abis-food`, click *uploading an existing file*, drag in everything inside the unzipped folder (including `assets`), keep `index.html` at the top level, then *Commit changes*.
2. **Vercel:** sign up with GitHub → *Add New → Project* → import `abis-food` → Framework Preset **Other**, leave build fields empty → *Deploy*.
3. **Domain:** Vercel project → *Settings → Domains* → add your .com and `www`. Add the DNS records Vercel shows (usually A `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`) where you bought the domain. HTTPS is automatic.

Address: Plot No.9, Phase 2, CTA Garden, Mangadu, Chennai 600122
Contact: 7010933369 · abisfoods99@gmail.com
