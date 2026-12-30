import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, QrCode, Volume2 } from "lucide-react";
import { Nav } from "./Nav";
import { Footer } from "./Sections";
import { ProjectInquiryModal } from "./ProjectInquiryModal";

export type QrVariant = "cafe" | "restaurant";

const COPY = {
  cafe: {
    eyebrow: "CAFE QR ORDERING SYSTEM",
    title: "Cafe QR Ordering System",
    intro:
      "Guests scan the table QR, see the full chai and coffee menu on their phone, and the order goes straight to the counter and kitchen — with the table number and a voice alert.",
    menuImg: "/qr-ordering/cafe-menu.jpg",
    kitchenImg: "/qr-ordering/cafe-kitchen-order.jpg",
    menuAlt: "Real cafe menu on a phone-friendly website with chai and coffee items",
    kitchenAlt: "Real cafe kitchen screen showing a new table order with voice alert controls",
    itemWord: "drink",
    foodWord: "chai and coffee",
    sampleNote: "Menu screens show a sample menu. Your system is built with your real menu, prices and photos.",
    liveUrl: "https://abusum.vercel.app",
  },
  restaurant: {
    eyebrow: "RESTAURANT QR ORDERING SYSTEM",
    title: "Restaurant QR Ordering System",
    intro:
      "Guests scan the table QR, order from their phone, and the order goes straight to the kitchen — with the table number attached and a voice alert announcing it.",
    menuImg: "/qr-ordering/restaurant-menu.jpg",
    kitchenImg: "/qr-ordering/restaurant-kitchen-order.jpg",
    menuAlt: "Real restaurant menu website with food photos, categories and prices",
    kitchenAlt: "Real kitchen screen showing New order Table 7 banner, Voice On and the order card",
    itemWord: "dish",
    foodWord: "food",
    sampleNote: "Menu screens show a sample menu. Your system is built with your real menu, prices and photos.",
    liveUrl: "https://restaurant-demo-two-cyan.vercel.app",
  },
} as const;

function steps(v: QrVariant) {
  const c = COPY[v];
  return [
    { t: "Scan the table QR — menu opens", d: `The guest scans the QR code on their table. The full photo menu opens on their phone in seconds. No app to install, no waiting to catch a waiter's eye.`, img: c.menuImg, alt: c.menuAlt, real: true },
    { t: "Tap an item — make it yours", d: `Tapping any ${c.itemWord} opens its screen: choose size or strength, set the quantity, and add a note like "less sugar" or "no onion". The note travels with the order, so nothing is lost.`, img: "/qr-ordering/step-02.jpg", alt: "Item screen illustration with size, quantity and note options" },
    { t: "Choose the table number", d: "The guest confirms their table number before sending. Every order carries its table number from start to finish, so it reaches the right table every time.", img: "/qr-ordering/step-03.jpg", alt: "Table number selection screen illustration" },
    { t: "Send — order goes straight to the kitchen", d: "One tap on Send Order and the cart goes directly to the kitchen screen, table number attached. No paper, no shouting across the room, no order forgotten in a waiter's pocket.", img: "/qr-ordering/step-04.jpg", alt: "Sending the order to the kitchen illustration" },
    { t: "Kitchen screen — timer and voice alert", d: "The order appears on the kitchen display instantly with a running timer. A voice alert announces \"New order, Table 7\", so the team hears it even during the rush. This is a real screen from the working system.", img: c.kitchenImg, alt: c.kitchenAlt, real: true },
    { t: "Guest watches live tracking", d: "On the guest's phone the status moves step by step: Received, Preparing, Ready, Served. They always know where their order is.", img: "/qr-ordering/step-06.jpg", alt: "Live order tracking screen illustration" },
    { t: "Served at the table", d: "When the kitchen marks it ready, staff serve the right table and the status becomes Served. Need water, help or the bill? One tap calls the waiter.", img: "/qr-ordering/step-07.jpg", alt: "Order served at the table illustration" },
    { t: "Waiting? Play a game", d: `While the ${c.foodWord} is being prepared, guests can play built-in games like Perfect Stop, Chess and Racing. Waiting feels short instead of long.`, img: "/qr-ordering/step-08.jpg", alt: "Waiting games screen illustration" },
    { t: "Earn reward points", d: "Every order earns points that turn into discounts, and favourite items can be reordered in one tap. Guests have a reason to come back.", img: "/qr-ordering/step-09.jpg", alt: "Reward points screen illustration" },
    { t: "Give a Google review", d: "After the visit, one tap opens the Google review page. Every happy guest gets the button, so real reviews grow steadily.", img: "/qr-ordering/step-10.jpg", alt: "Google review screen illustration" },
    { t: "Pay the bill, your way", d: "The bill is clear on the phone, with split-bill and tip options. Guests pay in their own app and show the screenshot at the counter, or pay cash. Staff confirm and close the order.", img: "/qr-ordering/step-11.jpg", alt: "Bill payment screen illustration" },
  ];
}

const FEATURES = [
  ["Customer menu", "Photos, categories, prices and item notes on the guest's phone."],
  ["Cart & tracking", "Placed, preparing, ready, served — the guest always knows."],
  ["Kitchen display", "Live orders, running timers and a voice alert on every new order."],
  ["Counter & billing", "Bills, split bill, tips and payment confirmation at the counter."],
  ["Staff roles", "Separate PIN logins for owner, manager, waiter, kitchen and cashier."],
  ["Service buttons", "Call waiter, ask for water or request the bill in one tap."],
  ["Games & rewards", "Waiting games, reward points and one-tap reorder of favourites."],
  ["Google reviews", "Every guest gets the review button after their visit."],
  ["Owner dashboard", "Order history and daily totals in one place, on any device."],
];

const BENEFITS = [
  ["Less waiting", "Orders reach the kitchen in seconds, not after a waiter's round trip."],
  ["Fewer mistakes", "Notes and table numbers travel with the order. Nothing is lost."],
  ["Staff serve, not run", "Your team spends time on guests, not carrying paper back and forth."],
  ["Every order recorded", "The owner sees the day's orders and totals in one place."],
];

export function QrLanding() {
  const [open, setOpen] = useState(false);
  const cards = [
    { v: "cafe" as QrVariant, href: "/work/cafe-qr-ordering-system", label: "For cafes & coffee shops" },
    { v: "restaurant" as QrVariant, href: "/work/restaurant-qr-ordering-system", label: "For restaurants & eateries" },
  ];
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Nav onOpenInquiry={() => setOpen(true)} />
      <main className="pt-6 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">
            <QrCode className="h-4 w-4" /> QR ORDERING SYSTEM
          </span>
          <h1 className="font-display mt-2 max-w-3xl text-[26px] leading-[1.12] font-extrabold tracking-[-0.035em] sm:mt-3 sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            Scan. Order. The kitchen hears it.
          </h1>
          <p className="mt-2 max-w-2xl text-[13px] leading-snug text-neutral-600 sm:mt-3 sm:text-base sm:leading-relaxed">
            Customers scan the table QR, order from their phone, and the order goes straight
            to the kitchen with the table number and a voice alert. Choose your business type
            to see the complete journey, step by step, with real screens.
          </p>
          <div className="mt-5 grid grid-cols-2 items-stretch gap-3 sm:mt-10 sm:gap-6">
            {cards.map(({ v, href, label }) => (
              <a key={v} href={href} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0AAA8C] hover:shadow-[0_24px_48px_-14px_rgba(10,170,140,0.22)] sm:rounded-3xl">
                <div className="aspect-[4/3] overflow-hidden bg-neutral-100 sm:aspect-[16/10]">
                  <img src={COPY[v].menuImg} alt={COPY[v].menuAlt} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col p-3.5 sm:p-7">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.08em] text-[#0AAA8C] sm:text-[11px] sm:tracking-[0.14em]">{label}</span>
                  <h2 className="font-display mt-1.5 text-[15px] leading-tight font-extrabold group-hover:text-[#0AAA8C] sm:mt-2 sm:text-3xl">{COPY[v].title}</h2>
                  <p className="mt-1.5 line-clamp-4 flex-1 text-xs leading-snug text-neutral-600 sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">{COPY[v].intro}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold sm:mt-4 sm:gap-1.5 sm:text-sm">
                    See full details <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-10 rounded-3xl bg-[#0A0A0A] p-6 text-white sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Tell us your budget.</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-300">
              Big or small, every business is welcome. See your new homepage first with a
              Free Homepage Preview, share your budget, and we will shape the right plan
              around it.
            </p>
            <a href="/#contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0AAA8C] px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0A0A0A]">
              Claim Free Homepage Preview <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </main>
      <Footer />
      <ProjectInquiryModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}

export function QrCaseStudy({ variant }: { variant: QrVariant }) {
  const [open, setOpen] = useState(false);
  const c = COPY[variant];
  const other = variant === "cafe" ? "restaurant" : "cafe";
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0A0A0A]">
      <Nav onOpenInquiry={() => setOpen(true)} />
      <main className="pt-10 pb-16 sm:pt-16 sm:pb-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
          <a href="/work/qr-ordering-system" className="text-sm font-semibold text-[#0AAA8C]">← QR Ordering System</a>
          <span className="mt-6 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">
            <QrCode className="h-4 w-4" /> {c.eyebrow}
          </span>
          <h1 className="font-display mt-3 max-w-3xl text-3xl font-extrabold tracking-[-0.035em] sm:text-5xl lg:text-[54px] lg:leading-[1.08]">{c.title}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">{c.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#journey" className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0AAA8C]">See how it works <ArrowRight className="h-4 w-4" /></a>
            <a href={c.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-6 py-3 text-sm font-semibold hover:border-[#0A0A0A]">Open live system <ArrowUpRight className="h-4 w-4" /></a>
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border border-neutral-200 bg-white">
            <img src={c.menuImg} alt={c.menuAlt} className="w-full object-cover object-top" />
            <p className="px-5 py-3 text-xs text-neutral-500">Real menu screen from the working system. {c.sampleNote}</p>
          </div>

          <h2 className="font-display mt-14 text-2xl font-extrabold sm:text-4xl">Busy hours break the old way of ordering.</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[["Long waits", "Guests wait to catch a waiter's eye, then wait again for the order to reach the kitchen."],
              ["Wrong orders", "Notes get lost between table and kitchen. Wrong items come back and tables leave unhappy."],
              ["No clear picture", "The owner cannot see in one place what is ordered, preparing, served or paid."]].map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-neutral-200 bg-white p-6">
                <h3 className="font-display text-lg font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{d}</p>
              </div>
            ))}
          </div>

          <h2 id="journey" className="font-display mt-14 scroll-mt-24 text-2xl font-extrabold sm:text-4xl">The complete journey, step by step</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
            From scanning the QR to paying the bill — every step the guest and your team take.
            Real screens are marked; the rest are clean illustrations with a sample menu.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {steps(variant).map((s, i) => (
              <article key={s.t} className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
                <div className={`overflow-hidden bg-neutral-100 ${s.real ? "aspect-[16/11]" : "aspect-[16/11] flex items-start justify-center"}`}>
                  <img src={s.img} alt={s.alt} loading="lazy" className={s.real ? "h-full w-full object-cover object-top" : "h-full object-contain"} />
                </div>
                <div className="p-5 sm:p-6">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">
                    Step {i + 1}{s.real ? " · Real screen" : " · Sample screen"}
                    {i === 4 ? <Volume2 className="h-4 w-4" /> : null}
                  </span>
                  <h3 className="font-display mt-2 text-xl font-extrabold">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{s.d}</p>
                </div>
              </article>
            ))}
          </div>

          <h2 className="font-display mt-14 text-2xl font-extrabold sm:text-4xl">From the real system</h2>
          <p className="mt-3 text-sm text-neutral-600 sm:text-base">Actual screens from the working system — not mockups.</p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
              <img src={c.kitchenImg} alt={c.kitchenAlt} loading="lazy" className="aspect-[16/11] w-full object-cover object-top" />
              <figcaption className="p-5 text-sm leading-relaxed text-neutral-600">
                <strong className="text-[#0A0A0A]">Real kitchen display.</strong> A new order arrives with its table
                number, timer and voice alert — "New order, Table 7" — so the team hears it during the rush.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-3xl border border-neutral-200 bg-white">
              <img src="/qr-ordering/table-qr.jpg" alt="Real printed table QR code" loading="lazy" className="aspect-[16/11] w-full object-contain bg-white" />
              <figcaption className="p-5 text-sm leading-relaxed text-neutral-600">
                <strong className="text-[#0A0A0A]">Real table QR code.</strong> Each table gets its own code, ready to print and place.
              </figcaption>
            </figure>
          </div>

          <h2 className="font-display mt-14 text-2xl font-extrabold sm:text-4xl">What's inside the system</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-neutral-200 bg-white p-6">
                <Check className="h-5 w-5 text-[#0AAA8C]" />
                <h3 className="font-display mt-3 text-lg font-extrabold">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">{d}</p>
              </div>
            ))}
          </div>

          <h2 className="font-display mt-14 text-2xl font-extrabold sm:text-4xl">What your business gains</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map(([t, d]) => (
              <div key={t} className="rounded-3xl bg-[#0A0A0A] p-6 text-white">
                <h3 className="font-display text-lg font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">{d}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-3xl border border-[#0AAA8C]/40 bg-white p-6 sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Built for your {variant === "cafe" ? "cafe" : "restaurant"}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-neutral-600 sm:text-base">
              The system is set up with your menu, your prices, your photos and your tables. It runs
              in the browser — guests need no app, and your team can use it on a phone, tablet or
              computer. Dine-in, takeaway and delivery flows included.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
              <div className="flex flex-col rounded-3xl bg-[#0A0A0A] p-5 text-white sm:p-7">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">Free Homepage Preview</span>
                <h3 className="font-display mt-2 text-xl font-extrabold sm:text-2xl">See your homepage first</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-300">
                  We design your new homepage first, with no obligation. You see the real
                  design for your business, then decide.
                </p>
                <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0AAA8C] px-6 py-3 text-sm font-semibold text-white hover:bg-white hover:text-[#0A0A0A] cursor-pointer">
                  Get Free Preview <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-col rounded-3xl border border-[#0AAA8C]/50 bg-[#0AAA8C]/5 p-5 sm:p-7">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0AAA8C]">Your Budget</span>
                <h3 className="font-display mt-2 text-xl font-extrabold sm:text-2xl">Tell us your budget</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                  Big or small, every business is welcome. Share your budget and we will
                  shape the best plan around it.
                </p>
                <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0AAA8C] cursor-pointer">
                  Share Your Budget <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a href={`/work/${other}-qr-ordering-system`} className="inline-flex items-center gap-2 rounded-full border border-neutral-300 px-6 py-3 text-sm font-semibold hover:border-[#0A0A0A]">
                See the {other} version <ArrowRight className="h-4 w-4" />
              </a>
              <p className="text-sm text-neutral-500">info@craftlogic.live</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <ProjectInquiryModal isOpen={open} onClose={() => setOpen(false)} />
    </div>
  );
}
