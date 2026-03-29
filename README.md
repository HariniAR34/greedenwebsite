# Greenden

Greenden is a responsive multi-page website built using HTML and Tailwind CSS. It is designed as a practical learning project that helps students understand real-world layout structure, utility-first styling, and responsive design patterns.

## Pages

- Home Page: Introduces Greenden with a modern hero section, learning highlights, and calls to action.
- Products Page: Displays plant-inspired products using a responsive card grid.
- Contact Page: Includes styled contact information and an organized user form.

## Responsive Design Highlights

- Mobile-first layout with Tailwind responsive breakpoints: `sm:`, `md:`, and `lg:`.
- Adaptive navigation and content sections for phones, tablets, and desktop screens.
- Consistent spacing, alignment, and typography across all pages.

## Learning Objectives

- Structure a multi-page responsive website with HTML and Tailwind CSS.
- Practice flexbox and grid utilities in realistic UI sections.
- Write clean, maintainable utility-class based markup.
- Build confidence in creating modern, accessible layouts.

## Outcome

By completing Greenden, you gain practical experience building polished and user-friendly responsive pages that strengthen your front-end portfolio.

## Tailwind Production Setup

This project now uses Tailwind CLI for production-ready CSS instead of the CDN runtime script.

### Install

Run:

```bash
npm install
```

### Build CSS (production)

Run:

```bash
npm run build-css
```

This generates a minified stylesheet at `dist/output.css`.

### Watch CSS (development)

Run:

```bash
npm run watch-css
```

Tailwind scans all HTML files and rebuilds `dist/output.css` whenever classes change.

## Project Files

- `index.html` - Home page
- `products.html` - Products page
- `contact.html` - Contact page
- `tailwind.config.js` - Shared Tailwind theme and content paths
- `src/input.css` - Tailwind source directives
- `dist/output.css` - Compiled output stylesheet
