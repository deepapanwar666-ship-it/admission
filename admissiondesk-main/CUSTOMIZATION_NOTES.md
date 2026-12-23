# Admission Desk website — customization notes

## Requested updates applied
- Retained the homepage, About Us, Blog, Contact Us, Privacy Policy and Terms & Conditions.
- Retained only the UPES (`/upes`) and Uttaranchal University (`/uttaranchal-university`) university landing pages.
- Removed the other university landing-page routes and added permanent redirects for their former URLs.
- Updated the site-wide colour system to navy/teal with a coral accent, including the two retained university page themes.
- Updated the proprietor to Deepa Pawar and contact email to deepapawar666@gmail.com.
- Replaced the former GST number with an upcoming Udyam Registration Number placeholder.
- Replaced the office address with a clearly marked dummy placeholder.
- Cleared the copied Google Tag Manager / Google Ads defaults so this site does not report conversions to the previous website's accounts.

## Before publishing
1. Set `NEXT_PUBLIC_SITE_URL` to the final production domain. The fallback is `https://example.com` intentionally.
2. Replace the dummy office address with the real business address.
3. Add the Udyam Registration Number after registration is complete.
4. Confirm the displayed phone number and WhatsApp number are the correct business contact details.
5. Add the new site's own analytics IDs (GA4, GTM, Meta Pixel) only if required.
6. Review all course fees, placement figures, testimonials, university claims and legal wording before launch.
7. Install dependencies with `npm ci`, then run `npm run build` before deployment.

## Run locally
```bash
npm ci
npm run dev
```
