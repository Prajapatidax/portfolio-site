# Portfolio Website

A multi-page portfolio site built with Tailwind CSS and vanilla JavaScript.

## Pages

- index.html: Home, hero, and featured work
- about.html: About, journey, and skills
- projects.html: Project archive with category filtering
- contact.html: Contact and social links

## UI Theme Selector System

This project includes a reusable theme selector that appears on first visit.

### Features

- Full-screen first-visit modal: "Choose Your Experience"
- 5 visual UI styles:
  - Minimalism
  - Glassmorphism
  - 3D / Depth UI
  - Neo-Brutalism
  - Neumorphism
- Theme cards with animated hover states and mini previews
- Instant theme switching without page reload
- Preference persistence via localStorage
- Auto-load saved theme on next visit
- "Change Theme" button in navbar to reopen selector
- Smooth transitions between themes

### Theme Storage Keys

- portfolio-ui-theme: Active UI theme id
- portfolio-ui-theme-initialized: Marks first-run selector completion

### Shared Theme Files

- theme-system.css: Selector UI, theme variables, and cross-site theme overrides
- theme-system.js: Selector rendering, persistence, and runtime theme switching logic

## Run Locally

1. Open the folder in VS Code.
2. Start a local static server (recommended).
3. Open index.html in a browser.

Example using Node:

```bash
npx serve .
```

## Accessibility and UX Notes

- Theme cards are keyboard focusable.
- Selector can be closed with Escape or backdrop click.
- Contrast adjustments are included for dark-mode + UI-theme combinations.

## Customization

To add a new UI style:

1. Add a theme entry in theme-system.js (id, title, description).
2. Define variables and style overrides in theme-system.css.
3. Add a preview card style block for the new theme id.

## License

Personal portfolio usage.
