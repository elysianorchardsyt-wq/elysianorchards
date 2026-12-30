# Deploy Elysian Orchards to GitHub + Cloudflare Pages

## Before you start

- Extract the ZIP.
- Create a GitHub account/repository if needed.
- Keep the existing GoDaddy domain and business email service active during testing.

## A. Upload the website to GitHub

1. Create a new repository, for example `elysian-orchards-website`.
2. Extract this ZIP on your computer.
3. Open the extracted `elysian-orchards-site` folder.
4. Upload **the contents of that folder** to the GitHub repository root. The repository root must contain `index.html`, `dry-fruits.html`, `product.html`, `assets/`, and the README files.
5. Commit the files to the `main` branch.

Do not put the whole extracted folder one level deeper in the repository. Cloudflare needs to see `index.html` at the root of the published site.

## B. Connect GitHub to Cloudflare Pages

1. Sign in to Cloudflare.
2. Open **Workers & Pages**.
3. Choose **Create application** and then continue to **Pages**.
4. Choose **Import an existing Git repository**.
5. Authorise Cloudflare to access the GitHub account/repository.
6. Select `elysian-orchards-website` and begin setup.
7. Use these build settings for this plain HTML/CSS/JavaScript site:

   - Production branch: `main`
   - Framework preset: `None` (or no framework)
   - Build command: `exit 0`
   - Build output directory: `.`
   - Root directory: leave blank / repository root

8. Save and deploy. Cloudflare will provide a temporary `*.pages.dev` address. Open that address and test all pages and buttons before connecting the main domain.

Cloudflare's current documentation for static HTML describes deploying a repository without a framework and using the build output directory where the static site files live. The top-level `index.html` is required for the root URL.

## C. Connect elysianorchards.com

1. In Cloudflare Pages, open the project → **Custom domains** → **Set up a custom domain**.
2. Enter `elysianorchards.com` and follow Cloudflare's prompts.
3. If Cloudflare asks you to move the domain's DNS nameservers, do not change them until you have recorded the current DNS records from GoDaddy.
4. Preserve the business email records before any DNS change: MX records, SPF TXT, DKIM TXT/CNAME, DMARC TXT, and any mail/autodiscover records shown in the GoDaddy DNS zone.
5. Recreate/verify those mail records in Cloudflare DNS before switching nameservers. Do not delete email-related records. Confirm email works after the change.
6. Follow the Cloudflare custom-domain instructions to finish connecting the domain to Pages.

The domain is also used for business email. A website DNS migration can interrupt email if existing MX/TXT/CNAME records are lost. Do not change nameservers or remove DNS entries unless you have a backup of the entire current DNS zone.

## D. How website updates deploy

Once GitHub integration is active:

- Update text or data files and commit them to `main`.
- Upload/replace images and videos using `MEDIA-GUIDE.md` and commit them to `main`.
- Cloudflare Pages automatically builds and publishes the updated site.

## E. Test before public launch

- Test `index.html`, `dry-fruits.html`, all eight product links, `about.html`, `contact.html`, `faq.html`, `blog.html` and both article links.
- On each two-variant product, choose 100g and 200g and confirm price and product images change together.
- Test quantity controls and ensure the WhatsApp message contains the correct product, selected variant, quantity, unit price and total.
- Test the floating WhatsApp button and contact form.
- Check that all image/video placeholders are replaced as media is uploaded.
- Test on a phone, not only desktop.
- Confirm business email still sends and receives after any DNS changes.

## Cloudflare Pages official references

- Static HTML deployment: https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- Git integration: https://developers.cloudflare.com/pages/get-started/git-integration/
- Custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/
- Pages limits: https://developers.cloudflare.com/pages/platform/limits/
