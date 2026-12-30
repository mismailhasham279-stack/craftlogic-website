import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Sections";
import { ProjectInquiryModal } from "./ProjectInquiryModal";

type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type LegalContent = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const PRIVACY: LegalContent = {
  eyebrow: "PRIVACY POLICY",
  title: "Privacy Policy",
  updated: "Last updated: 30 December 2026",
  intro:
    "CRAFTLOGIC respects your privacy and protects the information you share with us. This page explains, in simple words, what our website collects, why we collect it, and the control you always keep over your own information.",
  sections: [
    {
      heading: "What we collect",
      paragraphs: [
        "Information you send us. When you fill in the project inquiry form or email us, you share your name, email address and project details. We use this only to reply to you and to prepare your Free Homepage Preview or project plan.",
        "Analytics. We use Google Analytics (GA4) to understand how visitors use our website — for example, which pages are visited and how long people stay. This data is anonymous and does not tell us who you are.",
        "Cookies. Our website uses a small number of cookies so that analytics and basic site features work properly. You can block cookies in your browser settings; the website will still work.",
      ],
    },
    {
      heading: "What we never do",
      bullets: [
        "We never sell, rent or share your personal information with anyone.",
        "We never use your details for anything other than replying to your inquiry and working on your project.",
        "We do not run accounts or logins on this website, so there are no passwords for us to store.",
      ],
    },
    {
      heading: "How we protect your information",
      paragraphs: [
        "Your form messages are delivered directly to our business email, info@craftlogic.live, and are read only by CRAFTLOGIC. Access to that mailbox is restricted, and we keep project inquiries only as long as needed to reply, follow up and deliver your project. When information is no longer needed, it is deleted.",
      ],
    },
    {
      heading: "Your rights",
      paragraphs: [
        "Your information belongs to you. At any time, you can ask us to show you what we hold about you, correct it, or delete it completely. Email info@craftlogic.live and we will act on your request promptly.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        "If this policy changes, we will update the date at the top of this page so you always know which version applies.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        "Questions about this policy or your information? Email info@craftlogic.live or visit www.craftlogic.live. We reply personally to every message.",
      ],
    },
  ],
};

export const TERMS: LegalContent = {
  eyebrow: "TERMS & CONDITIONS",
  title: "Terms & Conditions",
  updated: "Last updated: 30 December 2026",
  intro:
    "Welcome to CRAFTLOGIC. By using our website (craftlogic.live) or starting a project with us, you agree to these terms. They are written in simple words so everything is clear before any work begins.",
  sections: [
    {
      heading: "1. Who we are",
      paragraphs: [
        "CRAFTLOGIC is a software development company based in Islamabad, Pakistan. We build business websites, landing pages, web applications, mobile apps, e-commerce stores, SaaS platforms and AI/chatbot solutions for clients in the UK, USA, Canada and other countries.",
      ],
    },
    {
      heading: "2. Our services",
      bullets: [
        "Free Homepage Preview: we design a preview of your homepage before you commit to anything. The preview is free and carries no obligation — you decide after seeing it.",
        "Agreed scope: every project has a clear scope, agreed in writing before work starts, so you know exactly what will be built.",
        "Clear communication: timelines and deliverables are confirmed in writing, and you are kept updated at every stage.",
      ],
    },
    {
      heading: "3. Your content",
      paragraphs: [
        "If you give us text, photos, logos or other material for your website, you confirm that you own it or have the right to use it. You are responsible for the accuracy of the content you provide.",
      ],
    },
    {
      heading: "4. Ownership",
      paragraphs: [
        "Work we create for you belongs to you on completion and handover of the project. Until handover, all designs, code and drafts remain the property of CRAFTLOGIC. Our own website content, logo and brand belong to CRAFTLOGIC and may not be copied without permission.",
      ],
    },
    {
      heading: "5. What we do not promise",
      paragraphs: [
        "We build professional, fast and search-friendly websites, but we cannot guarantee a specific Google ranking, number of visitors or amount of sales. Search results depend on many factors outside our control, including Google's own rules and your market. Anyone who promises you the top position is not being honest with you.",
      ],
    },
    {
      heading: "6. Liability",
      paragraphs: [
        "We take care to deliver quality work, but our total liability for any project is limited to the agreed value of that project. We are not responsible for losses caused by third-party services (such as hosting or domain providers) or by content you supplied.",
      ],
    },
    {
      heading: "7. Changes to these terms",
      paragraphs: [
        "We may update these terms from time to time. The date at the top of this page shows the latest version.",
      ],
    },
    {
      heading: "8. Governing law",
      paragraphs: ["These terms are governed by the laws of Pakistan."],
    },
    {
      heading: "9. Contact",
      paragraphs: [
        "Questions about these terms? Email info@craftlogic.live or visit www.craftlogic.live.",
      ],
    },
  ],
};

export function LegalPage({ content }: { content: LegalContent }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Nav onOpenInquiry={() => setOpen(true)} />
      <main className="pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">
            <ShieldCheck className="h-4 w-4" /> {content.eyebrow}
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl">
            {content.title}
          </h1>
          <p className="mt-3 text-sm font-medium text-neutral-500">{content.updated}</p>
          <p className="mt-5 text-sm leading-relaxed text-neutral-600 sm:text-base">
            {content.intro}
          </p>
          <div className="mt-8 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-10">
            {content.sections.map((section, i) => (
              <section key={section.heading} className={i > 0 ? "mt-8" : ""}>
                <h2 className="font-display text-lg font-extrabold sm:text-xl">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 32)} className="mt-2 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                    {p}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className="mt-3 space-y-2">
                    {section.bullets.map((b) => (
                      <li key={b.slice(0, 32)} className="flex gap-2.5 text-sm leading-relaxed text-neutral-600 sm:text-[15px]">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#0AAA8C]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
          <p className="mt-6 text-sm text-neutral-500">
            CRAFTLOGIC · Islamabad, Pakistan ·{" "}
            <a href="mailto:info@craftlogic.live" className="font-semibold text-[#0AAA8C]">
              info@craftlogic.live
            </a>
          </p>
        </div>
      </main>
      <Footer />
      <ProjectInquiryModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
