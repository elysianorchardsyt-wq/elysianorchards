# Elysian Orchards — Static Storefront

A responsive, static product catalogue and WhatsApp-led ordering website built from the supplied Shopify design references and Word documents. It is designed to deploy to **Cloudflare Pages from a GitHub repository**..

## What this version does

- Responsive home page with hero banner, product cards, seven video slots, Google review carousel, collection image slots and two blog cards.
- Product catalogue for the eight supplied products.
- Product detail pages with 100g / 200g selectors where applicable. Variant selection updates the price and the three product images for that variant. The supplied nutrition table appears first inside each product’s Nutritional Significance accordion. Mamra Almonds and Flavoured Pecan have one 200g variant each.
- Product page with three image slots, one muted-by-default video slot, related products, two square collection image slots and one Buy Now action.
- WhatsApp order links include product, selected weight, quantity, unit price and total.
- Floating WhatsApp button, About, Contact and FAQ pages, plus two complete blog articles.
- Google review cards transcribed from the supplied review screenshots and displayed in horizontally scrollable sections on Home and Dry Fruits pages.

## Important: ordering model

This is a **static WhatsApp-led storefront**, not a Shopify-style checkout or a dynamic order-management system. The website does not collect card/UPI payments, save orders to a database, reserve inventory or automatically create Shiprocket shipments. The customer sends the prepared order details to the business WhatsApp number. The business can then confirm availability, share a Razorpay payment link and arrange shipping in Shiprocket.

No Razorpay secret keys or Shiprocket credentials are included in this static project. Do not place API secrets in browser-side JavaScript.

## Quick start

1. Extract this ZIP on your computer.
2. Open the extracted `elysian-orchards-site` folder.
3. Upload the **contents** of this folder (so `index.html` is at the repository root) to a new GitHub repository.
4. Follow the Cloudflare Pages steps in `DEPLOY-TO-CLOUDFLARE.md`.
5. Add your images and videos using `MEDIA-GUIDE.md`.

You can test locally by opening a terminal in the folder and running:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser. Do not double-click HTML files directly; use a local server so the pages and scripts load consistently.

## Main files to know

- `assets/js/products.js` — product titles, descriptions, prices, weights, nutrition and media file paths.
- `assets/js/config.js` — business WhatsApp number, email, hero video and blog image paths.
- `assets/js/reviews.js` — manually transcribed Google review text, rating and topic chips.
- `assets/js/content.js` — About, Contact and FAQ copy.
- `assets/js/articles.js` — two supplied blog articles.
- `assets/css/styles.css` — colours, typography, spacing and responsive layout.

## Brand / content notes

- Prices and weights are taken from the eight product Word documents. Prices are shown as taxes included, as stated in those documents.
- Origin/geography sections in product source documents were omitted from public product copy.
- About Us wording was edited to avoid origin/geographical sourcing claims.
- The Google summary screenshot shows a 4.9 rating and 48 reviews, while the text note in the same document says 50+ reviews. To avoid publishing a conflicting review count, the website shows the 4.9 rating and individual review excerpts without a total count.
- The screenshots contain no standalone product photographs, hero banner, blog thumbnails or video files. Media spaces therefore show upload instructions until you add the final assets.
- Social profile URLs and a direct Google review profile URL were not included in the supplied files. The social links are left out until supplied; see `assets/js/config.js`.

## Current limitations

- Product images and videos are placeholders until supplied and uploaded.
- Contact form uses WhatsApp message hand-off; it does not save form submissions.
- Order Now / Buy Now actions open WhatsApp. No automated online checkout or payment confirmation is implemented.
- Review cards are manually maintained from the supplied screenshots. They do not synchronise with Google automatically.
- Product stock is not live-managed.

## Need help changing the site?

For normal image/video updates, follow `MEDIA-GUIDE.md`. For text, price, variant or product updates, edit the relevant data file listed above. Every GitHub commit to the production branch triggers a new Cloudflare Pages deployment once Git integration is configured.


## Latest design/content update
- Homepage hero uses separate desktop (16:5) and mobile (4:5) image files. The heading, green gradient and Shop Now CTA remain live HTML.
- Homepage includes the FAQ accordion section near the bottom.
- Product detail pages now load the full supplied product-document sections into expandable accordions. The opening product description is preserved in full.
- About Us, Contact and FAQ copy are sourced from the supplied Word documents.


## Latest update — hero, nutrition and recommendations
- Homepage hero uses separate JPG images: desktop `home-hero-desktop.jpg` (16:5) and mobile `home-hero-mobile.jpg` (4:5). The image has no text or gradient overlay; only the live Shop Now button sits over it.
- Nutrition tables have been moved to the beginning of the Nutritional Significance section for all eight products.
- Every product page now displays four related-product suggestions (excluding the current product).
