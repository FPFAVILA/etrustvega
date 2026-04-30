---
name: Variant checkout redirects
description: Custom checkout URLs per Shopify variant ID, with UTM parameter forwarding and TikTok pixel firing
type: feature
---
Maps numeric Shopify variant IDs to custom checkout URLs (e.g. ParadisePag).
Before redirecting, fires TikTok Pixel `InitiateCheckout` event via UTMify (`window.ttq.track`), then waits 300ms.
UTM params from current URL are forwarded to checkout URL.

Current mappings:
- `50124851445953` → `https://checkout.paradisepag.shop/VCCL1O8SCWVL` (Branco)

Key functions in `src/lib/variantRedirect.ts`:
- `attemptVariantRedirect(variantId)` — main entry point, returns boolean
- `firePixelAndRedirect(url)` — fires pixel + delayed redirect
- `buildRedirectUrl(url)` — appends UTM params
