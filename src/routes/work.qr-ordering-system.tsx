import { createFileRoute } from "@tanstack/react-router";
import { QrLanding } from "@/components/site/QrCaseStudy";
import { SITE_ORIGIN } from "@/lib/site";
export const Route = createFileRoute("/work/qr-ordering-system")({
  head: () => ({
    meta: [
      { title: "QR Ordering System for Cafes & Restaurants | CRAFTLOGIC" },
      { name: "description", content: "Guests scan the table QR, order from their phone, and the order reaches the kitchen with the table number and a voice alert. See cafe and restaurant versions step by step." },
      { property: "og:title", content: "QR Ordering System for Cafes & Restaurants | CRAFTLOGIC" },
      { property: "og:description", content: "Table QR ordering with live kitchen display, voice alerts, tracking, games, rewards and bill payment." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/work/qr-ordering-system` },
      { property: "og:image", content: `${SITE_ORIGIN}/qr-ordering/restaurant-menu.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/work/qr-ordering-system` }],
  }),
  component: QrLanding,
});
