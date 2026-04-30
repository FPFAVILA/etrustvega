// Variant checkout redirect map
// Maps Shopify numeric variant IDs to custom checkout URLs
// The variant ID from Shopify GraphQL is like "gid://shopify/ProductVariant/52959203819836"
// We extract the numeric part to match

declare global {
  interface Window {
    ttq?: {
      track: (event: string) => void;
    };
  }
}

const VARIANT_CHECKOUT_MAP: Record<string, string> = {
  "50124851445953": "https://checkout.paradisepag.shop/VCCL1O8SCWVL", // XR
  "50141522755777": "https://checkout.paradisepag.shop/VCCL1O8SCWVL", // 11
};

export function getVariantCheckoutUrl(variantId: string): string | null {
  const numericId = variantId.replace(/^gid:\/\/shopify\/ProductVariant\//, "");
  return VARIANT_CHECKOUT_MAP[numericId] || null;
}

export function buildRedirectUrl(checkoutUrl: string): string {
  try {
    const finalUrl = new URL(checkoutUrl);
    const currentParams = new URLSearchParams(window.location.search);
    currentParams.forEach((value, key) => {
      if (key.startsWith("utm_")) {
        finalUrl.searchParams.set(key, value);
      }
    });
    return finalUrl.toString();
  } catch {
    return checkoutUrl;
  }
}

/**
 * Fires TikTok Pixel InitiateCheckout event via UTMify,
 * then redirects after a short delay to ensure pixel fires.
 */
export function firePixelAndRedirect(checkoutUrl: string): void {
  try {
    if (window.ttq && typeof window.ttq.track === "function") {
      window.ttq.track("InitiateCheckout");
    }
  } catch (e) {
    // Silently fail if pixel not loaded
  }

  setTimeout(() => {
    window.location.replace(checkoutUrl);
  }, 300);
}

/**
 * Attempts variant redirect. Returns true if redirecting, false otherwise.
 */
export function attemptVariantRedirect(variantId: string): boolean {
  const redirectUrl = getVariantCheckoutUrl(variantId);
  if (!redirectUrl) return false;
  firePixelAndRedirect(buildRedirectUrl(redirectUrl));
  return true;
}
