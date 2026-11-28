/**
 * Prices, test period and payment links. The site is a static export, so payment runs
 * through Stripe Payment Links: plain URLs to a checkout hosted by Stripe. The links are
 * set at build time; while one is empty, its buy button is not rendered at all.
 */
export const billing = {
  currency: "CHF",
  /** Days of full access after the first start, without payment details. */
  trialDays: 14,
  plans: {
    core: {
      name: "Core",
      /** Swiss price notation: 2.90, 24.– */
      monthly: { amount: 2.9, label: "2.90", link: process.env.NEXT_PUBLIC_STRIPE_LINK_CORE_MONTHLY ?? "" },
      yearly: { amount: 24, label: "24.–", perMonthLabel: "2.–", link: process.env.NEXT_PUBLIC_STRIPE_LINK_CORE_YEARLY ?? "" },
    },
    pro: {
      name: "Pro",
      /** Pro is in the making and cannot be bought yet. The price is the planned one. */
      available: false,
      monthly: { amount: 7.9, label: "7.90", link: "" },
    },
  },
  /** Stripe customer portal login link, for cancelling and changing the plan. */
  portalUrl: process.env.NEXT_PUBLIC_STRIPE_PORTAL_URL ?? "",
  /** Where people land after paying (set as the success URL of each payment link). */
  successPath: "/willkommen",
} as const

export function canBuy(link: string): boolean {
  return link.startsWith("https://")
}
