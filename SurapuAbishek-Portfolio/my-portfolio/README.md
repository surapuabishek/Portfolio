# Surapu Abishek Portfolio

A static, single-page portfolio for Surapu Abishek. It is written in plain HTML, CSS, and JavaScript, with GSAP, ScrollTrigger, and Lenis loaded from CDNs.

## Table of Contents

- [Project Structure](#project-structure)
- [How the Website Works](#how-the-website-works)
- [index.html Guide](#indexhtml-guide)
- [style.css Guide](#stylecss-guide)
- [main.js Guide](#mainjs-guide)
- [How to Make Common Changes](#how-to-make-common-changes)
- [Running Locally](#running-locally)
- [Deployment](#deployment)
- [Customization Checklist](#customization-checklist)
- [Known Limitations](#known-limitations)
- [Troubleshooting](#troubleshooting)

## Project Structure

```text
surapu-portfolio/
├── index.html      # Page structure, content, SVG artwork, and script links
├── css/
│   └── style.css   # All global, section, component, and responsive styles
├── js/
│   └── main.js     # Interactions, animation setup, and dynamic SVG elements
└── README.md       # Project documentation
```

There is no build system or package manager. The browser loads the files directly.

## How the Website Works

The browser loads files in this order:

1. `index.html` creates the complete page.
2. Google Fonts and `css/style.css` provide typography and layout.
3. A small inline script in `<head>` decides whether the opening monogram animation should appear.
4. GSAP, ScrollTrigger, and Lenis are loaded from CDNs.
5. `js/main.js` creates extra SVG content and adds all behaviors.

The page is divided into sections linked by IDs:

| ID | Section |
|---|---|
| `home` | Hero and introduction |
| `about` | Personal summary and facts |
| `skills` | Languages, database, and tools |
| `projects` | Four featured projects |
| `education` | Degree, CGPA, and achievements |
| `experience` | Internship and project timeline |
| `contact` | Social links and contact form |

Every navigation link uses `href="#section-id"`. JavaScript intercepts these links and scrolls smoothly to the matching element.

## index.html Guide

### Document Head

The `<head>` contains:

- Character encoding and responsive viewport settings.
- Page title and SEO description.
- Google Font preconnections and font definitions.
- The stylesheet link.
- Intro-mode detection.

The inline intro detection uses `sessionStorage`. This means the intro can appear once for the browser session.

```javascript
sessionStorage.getItem('sa-intro')
```

To force the intro on a visit, remove the stored `sa-intro` key using the browser console:

```javascript
sessionStorage.removeItem('sa-intro');
location.reload();
```

The page also checks `prefers-reduced-motion`. Users who enable that setting receive no intro animation.

### SVG Icon Definitions

Near the top of `index.html`, hidden SVG `<symbol>` elements define reusable icons:

- `i-arrow`
- `i-down`
- `i-up`
- `i-plus`
- `i-github`
- `i-linkedin`
- `i-mail`
- `i-file`

An icon is used with:

```html
<svg class="icon"><use href="#i-arrow"/></svg>
```

To add a new icon, add a symbol with a unique `id`, then reference it with `href="#your-id"`.

### Opening Intro

The `<div id="intro">` is the full-screen monogram sequence. It contains:

- The animated `S` and `A` monogram.
- A soft light effect.
- A camera-style viewfinder.
- Intro caption text.
- A skip button.

The class `show-intro` on `<html>` controls whether the intro is displayed.

### Header and Menus

The desktop navigation is inside:

```html
<header class="nav" id="nav">...</header>
```

The mobile navigation is:

```html
<div class="menu" id="menu">...</div>
```

The button with `id="menuBtn"` opens and closes the mobile menu. It updates `aria-expanded` so the control exposes its open/closed state to assistive technology.

### Hero

The hero is `<section class="hero" id="home">`.

Change the following to update the main introduction:

- `.eyebrow` — short greeting.
- `.hero-title` — main headline. Use `.line` for a line and `<em>` for emphasized text.
- `.hero-sub` — biography summary.
- `.actions` — primary and secondary links.
- `.hero-meta` — current education and focus.

The circular ring text is generated using the SVG `textPath` element in `index.html`. Its text and size can be edited directly.

### About

The about section contains:

- A placeholder portrait monogram.
- A large lead paragraph.
- Supporting paragraphs.
- `<dl>` facts such as education and batch.
- A résumé request button.

The portrait is currently a text-based placeholder. Replace:

```html
<div class="pm">S<i>A</i></div>
```

with an `<img>` if you add a real portrait, and keep the surrounding `<figure>` and `<figcaption>` semantic structure.

### Skills

Skills are grouped with `.skill-group`. Each group includes:

```html
<div class="group-label">...</div>
<ul class="skill-list">
  <li class="skill">
    <span class="skill-glyph"></span>
    <span class="skill-name">Skill Name</span>
    <span class="skill-note">Where you used it</span>
  </li>
</ul>
```

Do not add percentage values. The design intentionally lists skills with usage context instead.

### Projects

Each project is an `<article class="project">` with:

- `.preview` — the visual SVG or artwork.
- `.p-info` — title, description, technology tags, and buttons.
- `.p-details` — expandable text.
- `.toggle` — button that controls the detail panel.

For an expandable project, the button and panel must use matching ARIA values:

```html
<button aria-controls="d1" aria-expanded="false">...</button>
<div class="p-details" id="d1">...</div>
```

The `d1`, `d2`, `d3`, and `d4` names must be unique. JavaScript finds their buttons and uses the nearest `.project` element to open the details.

Project numbers, titles, descriptions, technologies, and links are all editable directly in `index.html`.

The GitHub links currently point to the profile URL. Replace them with individual repository URLs when those repositories are available.

### Education

The `#education` section contains:

- `.edu-card` for the degree and CGPA.
- `.ach-list` for achievements.
- `.pending` badges for information that has not been verified.

Only replace placeholder text after confirming it is accurate.

### Experience

The `#experience` section uses an ordered timeline (`<ol class="tl">`). Each `<li class="tl-item">` represents one entry.

Timeline entry structure:

```html
<li class="tl-item reveal">
  <div class="tl-top">
    <b>Category</b>
    <span>Dates</span>
  </div>
  <h3>Title</h3>
  <p>Description</p>
</li>
```

Add `current` to the first class if the entry is current:

```html
<li class="tl-item current reveal">
```

### Contact

The contact section includes:

- LinkedIn and GitHub links.
- A placeholder email message.
- A name field.
- An email field.
- A message textarea.
- A status message for form feedback.

The form does not send an HTTP request or email. JavaScript copies the formatted message to the clipboard and tells the visitor to paste it into LinkedIn.

To enable actual sending, connect the form to Formspree, EmailJS, Netlify Forms, or a server/API, then change the submit logic in `main.js`.

### Footer

The footer contains:

- A back-to-top button.
- A scroll-progress ring.
- The oversized `SA.` monogram.

Change the copyright year and copyright text directly in `index.html`.

## style.css Guide

### CSS Variables

The `:root` block at the top of `css/style.css` contains the main design system:

| Variable | Purpose |
|---|---|
| `--terra` | Main terracotta color |
| `--terra-deep` | Dark terracotta and accent |
| `--ivory` | Main light background |
| `--cream` | Alternate section background |
| `--char` | Main dark text |
| `--muted` | Subtle text and borders |
| `--ink-soft` | Secondary text |
| `--line` | Dark translucent divider |
| `--line-ivory` | Light translucent divider |
| `--f-display` | Display serif font |
| `--f-body` | Body sans-serif font |
| `--f-mono` | Monospace labels |
| `--gutter` | Side spacing |
| `--ease` | Standard easing curve |

Changing these variables updates the most common design values across the page.

### Layout

The `.wrap` class creates the maximum content width and page gutters:

```css
max-width: 1360px;
padding-left: var(--gutter);
padding-right: var(--gutter);
```

Most sections use 12-column-style `grid-template-columns` combinations such as `7fr 5fr` or `3fr 9fr`.

### Section Markers

The CSS is organized in comments:

```text
Grain
Intro
Nav
Shared
Hero
About
Skills
Projects
Education
Experience
Contact
Footer
Responsive
```

Use these comments to find styles quickly. Search for the exact section name in the file.

### Fonts

The fonts are loaded in `index.html`:

- Bodoni Moda — display headings and monogram.
- Hanken Grotesk — body text.
- JetBrains Mono — labels and technical details.

If you change fonts:

1. Add or replace the Google Fonts link in `index.html`.
2. Update `--f-display`, `--f-body`, or `--f-mono` in `:root`.
3. Test headings, labels, and mobile layouts.

### Buttons

The reusable `.btn` class provides the base button style.

Modifiers:

- `.btn-solid` — terracotta-filled button.
- `.btn-sm` — smaller button.
- `.btn-ivory` — light button on the dark contact section.

The button hover effect is implemented with a pseudo-element that slides upward behind the text.

### Grain Texture

`.grain` uses an embedded SVG noise filter. It is fixed over the whole page and is mostly transparent. To disable the texture, remove or hide:

```html
<div class="grain" aria-hidden="true"></div>
```

To change its strength, modify the `.grain` `opacity` value.

### Responsive Breakpoints

At `980px`:

- Desktop links and status text hide.
- The menu button appears.
- Two-column layouts become one column.

At `600px`:

- Facts and form fields become one column.
- Skill items become more compact.
- Hero tags and some navigation details disappear.

Use browser developer tools to resize the page and inspect each breakpoint.

### Reduced Motion

The final media query disables animation and transitions for users who prefer reduced motion:

```css
@media (prefers-reduced-motion: reduce)
```

Do not remove this block; it is important for accessibility.

## main.js Guide

`main.js` is wrapped in an immediately invoked function expression:

```javascript
(function(){
  // Code
})();
```

This keeps most variables isolated from the global scope.

### Dependencies

The script reads these global libraries:

- `window.gsap`
- `window.ScrollTrigger`
- `window.Lenis`

If GSAP or ScrollTrigger fails to load, `motion` becomes false and the page still provides basic navigation and interactions. If Lenis is unavailable, regular browser smooth scrolling is used.

### Main Sections

Search for these comments in `main.js`:

| Comment | Responsibility |
|---|---|
| `Build illustrations` | Adds hand landmarks and exam question grid SVG nodes |
| `Smooth scroll` | Handles `#` links and Lenis scrolling |
| `Nav` | Mobile menu, hiding navigation, and scroll progress |
| `Project details` | Expands and collapses project descriptions |
| `Résumé request & form` | Starts the résumé request and copies messages |
| `Hero entrance` | Runs the first-load hero animation |
| `Intro` | Runs the full-screen monogram animation |
| `Scroll motion` | Configures reveal, preview, timeline, and parallax effects |

### Navigation and Scroll

Every link whose `href` begins with `#` is connected to the same click handler.

- Prevents the browser from jumping directly.
- Closes the mobile menu.
- Calls Lenis or native `scrollIntoView`.

Changing section heights or sticky navigation offsets may require adjusting:

```javascript
lenis.scrollTo(el, {
  offset: el.id === 'home' ? -200 : -64,
  duration: 1.5
})
```

### Mobile Menu

The menu has one state variable:

```javascript
let menuOpen = false
```

Opening the menu adds `open` to `#menu`, updates the button text, and stops Lenis. Pressing Escape calls `closeMenu()`.

### Scroll Progress

`onScroll()` calculates page progress and updates `#progRing`.

It also:

- Adds `.scrolled` to the navigation after 8 pixels.
- Hides navigation while scrolling down past 480 pixels.
- Highlights the desktop navigation link for the section in view.

The active-section observer maps `education` to `experience`, because both sections share the experience-style navigation context.

### Project Expander

The project expander toggles a `.open` class on the nearest `.project`.

It updates:

- `aria-expanded`.
- Button text.
- The CSS grid height for `.p-details`.
- ScrollTrigger measurements after the expansion.

Do not duplicate button IDs. IDs for detail panels must remain unique.

### Form Behavior

The form validates only name and message. The email field is optional.

The submitted message format is:

```text
Hi Surapu,

<message>

— <name> (<email>)
```

It first tries `navigator.clipboard.writeText()`. If clipboard access is blocked, it selects the message and asks the visitor to copy it manually.

### Intro Timing

The intro timeline is controlled inside the `Intro` section.

Important values include:

- `9000` — failsafe timeout.
- `1400` — fallback delay before building the animation.
- Timeline positions such as `1.15`, `2.75`, `3.75`, and `3.7`.
- `0.8` and `1.1` — skip and closing durations.

Change timeline values carefully. Values separated by a comma refer to time positions on GSAP's timeline.

### Scroll Animations

The `.reveal` class is applied to elements that should enter the page as they become visible.

GSAP ScrollTrigger also animates:

- The hero background track.
- The monogram ring.
- Project preview clips.
- The grocery budget bar.
- The experience timeline line.
- The footer monogram.

Adding a new element to `.reveal` in `index.html` is enough to use the default reveal effect.

## How to Make Common Changes

### Change Personal Name

Update these places in `index.html`:

1. `<title>`.
2. Meta description.
3. Brand text.
4. Hero greeting.
5. About text.
6. Footer credit.
7. Ring and monogram text.

Also update matching values in `main.js` if the résumé or intro text includes a name.

### Change Education

Edit the `#education` section and the hero/about facts. Keep the degree, institution, batch, and CGPA consistent across both places.

### Add a Project

Copy one complete `<article class="project">` block in `index.html`.

Then update:

- The number in `.p-num`.
- The project title and description.
- Technology tags.
- SVG artwork or preview color.
- Detail panel ID.
- Button `aria-controls`.
- GitHub URL.

The JavaScript will automatically connect all `.toggle` buttons.

### Add a Skill

Inside an existing `<ul class="skill-list">`, add:

```html
<li class="skill">
  <span class="skill-glyph"></span>
  <span class="skill-name">Skill Name</span>
  <span class="skill-note">Example of where used</span>
</li>
```

### Change the Brand Colors

Edit the variables near the top of `css/style.css`:

```css
--terra: #B7654A;
--terra-deep: #914832;
--ivory: #F7F3EA;
--cream: #EEE7DB;
--char: #25231F;
```

Avoid changing only individual classes. The variable values keep the design consistent.

### Change the Intro

To disable it completely:

1. Remove `show-intro` logic from the head script.
2. Remove or hide `#intro`.
3. Optionally remove `.show-intro` styles from `style.css`.

To shorten it, modify the GSAP timeline in `main.js` and reduce its total positions. Keep the skip button and failsafe timeout.

### Add a Working Contact Form

The current form is only a message-copy workflow. To send real messages:

1. Replace `form.addEventListener('submit', ...)` in `main.js`.
2. Send the name, email, and message to your chosen provider or API.
3. Await the request result.
4. Show success or failure inside `#formStatus`.
5. Never expose API secrets or private keys in frontend JavaScript.

## Running Locally

### Simple Option

Open `index.html` directly in a browser.

This works for static viewing, but some browser features behave differently for local files. A local server is more reliable.

### VS Code Live Server

1. Install the Live Server extension.
2. Open the project folder.
3. Right-click `index.html`.
4. Choose **Open with Live Server**.

### Python Local Server

From the project folder:

```powershell
python -m http.server 5500
```

Open:

```text
http://localhost:5500/
```

Stop the server with `Ctrl+C`.

### Internet Requirement

Fonts and animation libraries are loaded from CDNs, so the page requires internet access on its first load unless you download and host those dependencies locally.

## Deployment

### GitHub Pages

1. Commit and push the project to GitHub.
2. Open repository **Settings**.
3. Open **Pages**.
4. Select the branch and `/ (root)` folder.
5. Save and wait for the deployment URL.

The repository root must contain `index.html`.

### Netlify or Vercel

Create a new site from the GitHub repository.

Because the project has no build step:

- Build command: leave empty.
- Publish directory: `/`.

## Customization Checklist

- [ ] Replace the name and title.
- [ ] Update the meta description.
- [ ] Replace placeholder portrait.
- [ ] Update education and CGPA.
- [ ] Add real experience dates.
- [ ] Add verified achievements.
- [ ] Replace profile URLs with repository URLs.
- [ ] Add or remove project cards.
- [ ] Update LinkedIn, GitHub, and email details.
- [ ] Replace placeholder text in the timeline.
- [ ] Update footer year and copyright.
- [ ] Test desktop, tablet, and mobile layouts.
- [ ] Test keyboard focus and menu behavior.
- [ ] Test with reduced motion enabled.
- [ ] Test with the internet offline/online if CDNs are used.

## Known Limitations

- The contact form does not send messages.
- The email link is a placeholder.
- Achievements are marked as pending.
- Resume download/request is not implemented.
- The portrait is a monogram instead of a photo.
- Project links go to the GitHub profile because individual project URLs are not yet provided.
- All animation libraries depend on internet access unless vendored locally.
- No automated tests or build process are included.

## Troubleshooting

### Animations Do Not Start

- Check the browser console for blocked CDN requests.
- Confirm the GSAP and ScrollTrigger CDN URLs load.
- Check whether reduced motion is enabled.
- Clear the `sa-intro` session key and reload.

### The Intro Never Returns

Session storage prevents it from playing again during the same browser session. Open a private window or run:

```javascript
sessionStorage.removeItem('sa-intro');
location.reload();
```

### The Mobile Menu Does Not Open

- Confirm `#menuBtn` and `#menu` exist in `index.html`.
- Confirm `js/main.js` loads after `index.html`.
- Check the browser console for JavaScript errors.

### The Smooth Scroll Does Not Work

Lenis may fail to load. The fallback calls `scrollIntoView()`, so navigation should still work. Check the network console and verify that the Lenis CDN URL is available.

### Clipboard Copy Fails

Clipboard access commonly requires HTTPS or `localhost`. A local file or restrictive browser permission may prevent copying. The fallback automatically selects the message text.

### Layout Looks Broken

- Confirm `css/style.css` is linked correctly.
- Confirm the browser is not using a cached old stylesheet.
- Open developer tools and disable cache.
- Check for missing closing tags in `index.html`.
- Test the 980px and 600px responsive breakpoints.
