# Room Service Menu · Le Monet Hotel

Online room service menu, hosted with GitHub Pages. Plain HTML, CSS and a small JavaScript file for the dropdown, with no build step.

Live at: https://misiane.github.io/lmh-room-service-menu/

## How it works

- The menu is real text (not a picture), so it stays sharp and easy to read on any phone and works with screen readers.
- A dropdown sticks to the top while scrolling. Picking a section jumps to it, and the dropdown follows along as you scroll.
- Five dishes have their photo beside them, in `img/`: Soup du Jour, Le Monet Club, Linguine Vigan Pasta, Strawberry Champorado, and the turon group. The photos are cut out with transparent backgrounds so they sit cleanly on the page.
- Fonts (Poppins and Playfair Display) are included in `fonts/`, so the page makes no requests to other sites.

## Updating the menu

Everything is in `index.html`. Each dish is one line:

```html
<li><span>Fried Calamari</span><b>P450</b></li>
```

Change the name or the price, add a line to add a dish, or delete a line to remove one. Each section is a `<section>` block; keep its `id` in step with the matching entry in the dropdown (`<select id="jump">`) near the top.

To put a photo on a dish, save it as a WebP with a transparent background in `img/` and give the line a `photo` class, using the photo's width divided by its height for `--ar`:

```html
<li class="photo" style="--photo:url(img/club.webp);--ar:1.40"><span>Le Monet Club</span><b>P460</b></li>
```

Commit and push to `main`, and GitHub Pages updates within a minute or two.

## Preview locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000
