import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, PRIVACY } from "@/components/site/LegalPage";
import { SITE_ORIGIN } from "@/lib/site";
export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | CRAFTLOGIC" },
      { name: "description", content: "How CRAFTLOGIC protects your information: what our website collects, why, and the control you always keep. We never sell or share your personal details." },
      { property: "og:title", content: "Privacy Policy | CRAFTLOGIC" },
      { property: "og:description", content: "What CRAFTLOGIC collects, why, and how your information is protected. We never sell or share your personal details." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_ORIGIN}/privacy` },
      { property: "og:image", content: `${SITE_ORIGIN}/og-preview.png` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_ORIGIN}/privacy` }],
  }),
  component: () => <LegalPage content={PRIVACY} />,
});
