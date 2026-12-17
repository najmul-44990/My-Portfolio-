# Najmul Haque — Developer Portfolio

A static, dependency-free personal portfolio built with semantic HTML, custom CSS, and vanilla JavaScript. It follows the project brief: a clean, minimal developer portfolio with a learning journey, honest skill levels, seven in-progress projects, a Codeforces section, education, current learning, career goals, and a validated contact form.

## Run it

No build step is required.

```bash
cd "/c/My Portfolio"
python3 -m http.server 8000
```

Open <http://localhost:8000>.

All asset paths are relative, so the site also works when served from a subdirectory. A local server is recommended for predictable form behavior and caching.

## Project structure

```
index.html                 All page content and structure
assets/css/style.css       Design system, layout, components, responsive rules
assets/js/main.js          Menu, scrollspy, reveal animations, form validation
assets/favicon.svg         SVG favicon
assets/profile.jpg         User-provided profile photo
assets/og-cover.svg        Social preview image source
assets/og-cover.png         Social preview image used by Open Graph
README.md                  This file
```

## Update the personal details

Everything is plain HTML in `index.html`, so there is no framework or content API to learn.

- **Name, title, biography:** edit the matching text in the hero, About, Education, and footer sections.
- **Contact details:** the Email, GitHub, LinkedIn, and Facebook values are placeholders:
  - `your.email@example.com`
  - `github.com/your-username`
  - `linkedin.com/in/your-profile`
  - `facebook.com/your-name`

- The email also appears in the JavaScript contact fallback (`contactEmail` in `assets/js/main.js`) and in the JSON-LD block in the page `<head>`. Replace all occurrences, then verify each link.

- The Codeforces handle `najmul_cf` is the one supplied in the brief and is already linked.

- **Profile photo:** the avatar uses `assets/profile.jpg`. Replace that file to update the photo; the frame is square and crops the image with `object-fit: cover`.
- **Resume:** the hero button is intentionally disabled. When a PDF is ready, save it as `assets/Najmul-Haque-Resume.pdf` and replace the button with:

  ```html
  <a class="btn btn-outline" href="assets/Najmul-Haque-Resume.pdf" download>
    Download Resume
  </a>
  ```

  Remove the `hero-note` paragraph or change it to a short line such as "Resume available for download."

- **Projects:** each card currently shows `In Progress` and `Repository: to be added`. Only change a card to `Completed` when the implementation actually exists. Then add the real repository/demo URLs and a real button. Do not publish a project as completed before its code is available.

- **Codeforces stats:** the rating, rank, and member-since date were read from the Codeforces API on 16 December 2026 (`rating: 811`, `Newbie`, registered 23 December 2025). Refresh these manually if the profile changes. The page intentionally does not show solved counts unless they can be verified.

## Contact form

The form validates name, email, subject, and message, shows inline errors, and focuses the first invalid field. It is **not connected to an email service**, so a valid submission shows an honest notice with an email address instead of a fake success message.

To connect it, use a form endpoint such as Formspree, Netlify Forms, or EmailJS:

1. Create the form/route and copy the endpoint.
2. Add `action="https://formspree.io/f/your-id"` and `method="POST"` to the form for a provider that supports native POST, or keep JavaScript and `fetch` to the endpoint for an AJAX provider.
3. Replace the final status text with the provider's success response handling.
4. Keep the client-side validation; it improves usability but is not a substitute for server-side validation.

If you use a native POST, add a hidden form key or the provider's required fields, and serve the site over HTTPS.

## Deploy

**GitHub Pages**

1. Push the folder to a repository.
2. In repo settings, open Pages.
3. Choose the branch (for example `main`) and folder (`/`, or `/docs` if you move files there).
4. Wait for the deployment, then visit `https://<username>.github.io/<repo>/`.

Because asset paths are relative, the site works in a project page subpath. For a user site (`<username>.github.io` root), the same files work unchanged.

**Vercel**

Import the repository, choose the other/framework preset or "Static" build, and leave the build command empty with output directory `/` (or the folder containing `index.html`). No Node build is required.

Before adding a custom domain, update the canonical URL and Open Graph image URL if you add them. The current OG image uses a relative path, which is fine for local viewing but should be absolute for social scrapers.

## Design and accessibility notes

- White background, electric blue primary accent, soft cyan and violet secondary accents, near-black text. Page background `#ffffff`, alternating sections `#f4f6fa`, cards `#ffffff`.
- Inter via Google Fonts, with system-font fallbacks. The site still works if the font request is blocked.
- Responsive down to phone widths: the navigation becomes a menu, project cards stack, the hero becomes single-column, and the form fields stack.
- Keyboard accessible: skip link, visible focus styles, labeled form fields, `aria-expanded` on the menu button, `aria-current` on the active nav link, and `aria-live` form errors/status.
- Header and mobile-menu links scroll to the section heading, close the mobile menu first, reveal the target section, update the URL hash, and move focus to the heading.
- Reduced-motion preference disables reveal movement, background drift, floating chips, and progress animation.
- No fake statistics, experience, GPA, certifications, or social links. Contact placeholders are labeled as placeholders on the page.
- No frameworks, build step, or external JS libraries. The only external resource is Google Fonts, with system-font fallbacks.

## Before you share the site

- Replace the email, GitHub, LinkedIn, and Facebook placeholders in `index.html` (and the JSON-LD email / `contactEmail` in `main.js`).
- Add `assets/Najmul-Haque-Resume.pdf` if you want the resume button to work.
- Add real repository/demo links and change a project to `Completed` only when the code exists.
- Connect the contact form if you want submissions to arrive somewhere.
- Refresh the Codeforces rating/rank/member-since values if the profile changes.
- Update the Open Graph image URL to an absolute URL if you deploy to a custom domain.

## Checks performed

- All seven project cards are present, with the brief's features and no invented repository or demo links.
- Contact form validation is implemented without a submission-success claim.
- Codeforces data was read from the public API rather than invented.
- Assets use relative paths for local and GitHub Pages hosting.
- Tested from 320px wide phones to 1920px desktops with no horizontal overflow.
- Mobile menu, keyboard skip link, form validation, scrollspy, reduced-motion, and no-JS fallback were checked in a browser.
- Header/mobile-menu navigation was tested at 320, 390, 768, 1024, and 1440px: the target section lands below the sticky header, its content is visible, the menu closes, and the URL hash/focus update correctly.
