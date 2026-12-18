# Room Service Menu · Le Monet Hotel

Online room service menu, hosted with GitHub Pages. Plain HTML and CSS, with no JavaScript and no build step.

Live at: https://misiane.github.io/lmh-room-service-menu/

## How it works

- The menu is real text (not a picture), so it stays sharp and easy to read on any phone and works with screen readers.
- A bar of section buttons sticks to the top while scrolling. Tapping one jumps to that section.
- Fonts (Poppins and Playfair Display) are included in `fonts/`, so the page makes no requests to other sites.

## Updating the menu

Everything is in `index.html`. Each dish is one line:

```html
<li><span>Fried Calamari</span><b>P450</b></li>
```

Change the name or the price, add a line to add a dish, or delete a line to remove one. Each section is a `<section>` block; keep its `id` in step with the matching button in the `<nav class="chips">` bar at the top. Commit and push to `main`, and GitHub Pages updates within a minute or two.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000
