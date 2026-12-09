# Viruvi Technology website

Responsive static website for Viruvi LLC / viruvitech.com. Built with HTML, CSS and a small progressive-enhancement navigation script. No installation, framework, database or runtime API keys are required.

## Local preview

Open `site/index.html`, or run:

```sh
python -m http.server 8000 --directory site
```

Then visit http://localhost:8000.

## Cloudflare Pages

- Production branch: `main`
- Framework preset: None
- Build command: `exit 0`
- Build output directory: `site`
- Environment variables: none

Deploy only the `site/` directory. The `branding/` folder contains reusable SVG artwork and usage guidance. Cloudflare `_headers` supplies the site's security policy. No analytics or contact form service is included; business inquiries use an email link.

Website DNS changes must preserve existing Zoho MX, SPF, DKIM, DMARC and verification records. Add custom domains through Pages before changing website records. Keep email configuration unchanged.

## Content and assets

Historical organization names identify founder experience, not Viruvi clients or endorsements. Viruvi Labs initiatives are labeled in development. SVG artwork is vector-based and includes outlined lettering.

No license is granted for the Viruvi name, logo or website content merely by publishing this repository.
