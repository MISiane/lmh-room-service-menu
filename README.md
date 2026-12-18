# Room Service Menu · Le Monet Hotel

Online room service menu, hosted with GitHub Pages. Plain HTML, CSS and a small JavaScript file for the dropdown, with no build step.

Live at: https://misiane.github.io/lmh-room-service-menu/

## How it works

- The menu is real text (not a picture), so it stays sharp and easy to read on any phone and works with screen readers.
- A dropdown sticks to the top while scrolling. Picking a section jumps to it, and the dropdown follows along as you scroll.
- Fonts (Poppins and Playfair Display) are included in `fonts/`, so the page makes no requests to other sites.

## Updating the menu

Everything is in `index.html`. Each dish is one line:

```html
<li><span>Fried Calamari</span><b>P450</b></li>
```

Change the name or the price, add a line to add a dish, or delete a line to remove one. Each section is a `<section>` block; keep its `id` in step with the matching entry in the dropdown (`<select id="jump">`) near the top.

If you change `style.css` or `script.js`, also bump the `?v=3` number on their links at the top and bottom of `index.html` (to `?v=4`, and so on). Phones keep an old copy of those files for about ten minutes, and a new number makes every phone fetch the fresh one straight away.

Commit and push to `main`, and GitHub Pages updates within a minute or two.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000
