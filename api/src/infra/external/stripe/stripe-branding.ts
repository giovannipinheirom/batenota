import type Stripe from 'stripe';

/**
 * Batenota look for the Stripe Checkout page, sent with every session so it does not
 * depend on the account's dashboard branding (olive green by default).
 * Colors follow the product: white background and blue button.
 */
const BRAND_LOGO_URL =
  'https://www.batenota.example/icon-512.png';

export const CHECKOUT_BRANDING: Stripe.Checkout.SessionCreateParams.BrandingSettings =
  {
    display_name: 'Batenota',
    background_color: '#ffffff',
    button_color: '#2433b5',
    border_style: 'rounded',
    font_family: 'inter',
    logo: { type: 'url', url: BRAND_LOGO_URL },
    icon: { type: 'url', url: BRAND_LOGO_URL },
  };
