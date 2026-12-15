export const WHATSAPP_URL = "https://wa.me/61425859901";

/** Where the main "Ignite Your Growth" action leads until the contact section exists. */
export const PRIMARY_CTA = { label: "Ignite Your Growth", href: "#contact" } as const;

export type NavItem = { label: string; href: string; upcoming?: true };

/**
 * Sections built in this phase link to their anchors. Pages that arrive in later
 * phases link to clearly labelled rows in the footer placeholder.
 */
export const NAV_ITEMS: ReadonlyArray<NavItem> = [
  { label: "Home", href: "#top" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio", upcoming: true },
  { label: "Systems", href: "#systems", upcoming: true },
  { label: "About", href: "#about" },
  { label: "Insights", href: "#insights", upcoming: true },
  { label: "Contact", href: "#contact" },
];
