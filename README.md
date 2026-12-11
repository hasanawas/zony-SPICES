# Zony Spices website

Static website for **Zony Spices**, Mawanella. *Where Flavor Begins.*
Retail & wholesale spices, dry fruits, nuts, coconut oil and sambal. Customers fill a cart and send the whole order to WhatsApp in one message.

Plain HTML, CSS and JavaScript. No build step, hosted free on GitHub Pages.

## Editing the site

| What you want to change | File |
|---|---|
| Products, sizes, prices, badges, categories | `assets/js/products.js` |
| WhatsApp number, email, opening hours, "sample price" / "sample review" labels | `ZONY_SETTINGS` at the top of `assets/js/products.js` |
| Any text on the page in English, Sinhala or Tamil | `assets/js/i18n.js` |
| Reviews | the `SAMPLE REVIEWS` section in `index.html` |

The cart is saved in the customer's browser, so it survives a page reload. Checkout opens WhatsApp with every item, quantity, line total, subtotal, delivery or pickup, name, phone and address. There is no online payment; the shop confirms the delivery charge on WhatsApp.

Design options that were explored are kept in `/options/` for reference.
| Colours and fonts | `:root` at the top of `assets/css/site.css` |
| Cart behaviour (delivery/pickup, checkout message) | `assets/js/cart.js` |
| Product photos | `assets/img/products/` (card photo, 4:3) and `assets/img/posters/` (full poster) |

You can edit any file directly on github.com (open the file, click the pencil icon, then **Commit changes**). The live site updates in about a minute.

### Adding a product

In `assets/js/products.js`, copy one product block `{ ... },`, paste it below, and change:

- `id`: short unique name, e.g. `"turmeric-powder"`
- `category`: one of `spices`, `tea`, `dryfruits`, `pantry`
- `image` / `poster`: upload the photos to `assets/img/products/` and `assets/img/posters/`
- `name` and `desc`: English (`en`), Sinhala (`si`), Tamil (`ta`)
- `variants`: sizes and prices in LKR, numbers only

### Going live with real prices and reviews

When the real prices are in, set `pricesArePlaceholders: false`. When the reviews are real, set `reviewsAreSamples: false`. Both are in `ZONY_SETTINGS`. This removes the "sample" labels.

## Hosting

GitHub Pages serves the `main` branch root. Settings → Pages → Source: **Deploy from a branch**, `main`, `/ (root)`.

### Adding a custom domain later

1. Buy the domain (for example `zonyspices.lk` or `zonyspices.com`).
2. In the domain's DNS settings add:
   - For the root domain: four `A` records pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - For `www`: a `CNAME` record pointing to `hasanawas.github.io`
3. In this repo go to **Settings → Pages → Custom domain**, enter the domain and save. GitHub creates a `CNAME` file for you.
4. Tick **Enforce HTTPS** once it becomes available (can take up to an hour).

All links in the site are relative, so nothing else needs to change.

## Later (v2 ideas)

Offers banner, Instagram feed, recipes, TikTok/YouTube, and a full shopping cart with online payments if the shop wants to move to a web app.
