# Brevo Domain Records for djaouad.is-a-dev

These DNS records need to be added to your domain provider (Cloudflare, etc.) to enable Brevo email sending for `djaouad.is-a.dev`.

## Required DNS Records

| Type | Name | Value | TTL |
|------|------|-------|-----|
| TXT | `@` | `brevo-code:1e3c6d9d8e0ab9f3169b068380d5ce0a` | Auto |
| CNAME | `brevo1._domainkey` | `b1.djaouad-is-a-dev.dkim.brevo.com` | Auto |
| CNAME | `brevo2._domainkey` | `b2.djaouad-is-a-dev.dkim.brevo.com` | Auto |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com` | Auto |
| CNAME | `contact` | `contact-djaouad-is-a-dev.brand.brevosend.com` | Auto |
| CNAME | `r.contact` | `contact-djaouad-is-a-dev.r.brand.brevosend.com` | Auto |
| CNAME | `img.contact` | `contact-djaouad-is-a-dev.img.brand.brevosend.com` | Auto |

## How to Add These Records

1. Log into your DNS provider (Cloudflare, etc.)
2. Add each record above to your `djaouad.is-a.dev` zone
3. Wait 5-15 minutes for propagation
4. Verify in Brevo dashboard

## Notes
- These records were provided for Brevo domain verification
- Actual DNS configuration must happen at your domain provider
- Brevo requires all records to be present for domain verification
