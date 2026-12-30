import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, TERMS } from "@/components/site/LegalPage";
import { SITE_ORIGIN } from "@/lib/site";
export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | CRAFTLOGIC" },
      { name: "description", content: "CRAFTLOGIC terms in simple words: Free Homepage Preview with no obligation, scope agreed in writing, ownership on handover, and honest promises." },
      { property: "og:title", content: "Terms & Conditions | CRAFTLOGIC" },
      { property: "og:description", content: "Free Homepage Preview with no obligation, scope agreed in writing before work starts, ownership on handover." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/terms` },
      { property: "og:image", content: `${SITE_ORIGIN}/og-preview.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/terms` }],
  }),
  component: () => <LegalPage content={TERMS} />,
});
