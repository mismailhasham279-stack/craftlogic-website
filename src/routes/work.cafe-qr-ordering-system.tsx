import { createFileRoute } from "@tanstack/react-router";
import { QrCaseStudy } from "@/components/site/QrCaseStudy";
import { SITE_ORIGIN } from "@/lib/site";
export const Route = createFileRoute("/work/cafe-qr-ordering-system")({
  head: () => ({
    meta: [
      { title: "Cafe QR Ordering System | CRAFTLOGIC" },
      { name: "description", content: "Cafe table QR ordering: full chai and coffee menu on the guest phone, orders straight to the kitchen with table number, voice alert, live tracking and bill payment." },
      { property: "og:title", content: "Cafe QR Ordering System | CRAFTLOGIC" },
      { property: "og:description", content: "See the complete cafe QR ordering journey step by step with real menu and kitchen screens." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/work/cafe-qr-ordering-system` },
      { property: "og:image", content: `${SITE_ORIGIN}/qr-ordering/cafe-menu.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/work/cafe-qr-ordering-system` }],
  }),
  component: () => <QrCaseStudy variant="cafe" />,
});
