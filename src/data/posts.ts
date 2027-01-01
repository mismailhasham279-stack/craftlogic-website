export type PostBlock =
  | { kind: "p"; text: string }
  | { kind: "h2"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "image"; src: string; alt: string }
  | { kind: "callout"; title?: string; text: string };

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  published: string;
  readTime: string;
  author: string;
  blocks: PostBlock[];
}

export const POSTS: Post[] = [
  {
    slug: "how-a-professional-website-brings-more-customers",
    title: "How a Professional Website Brings More Customers to Your Business",
    description:
      "A professional website works for your business 24/7: it builds trust, answers customer questions, and turns visitors into paying customers. Here is how.",
    date: "October 29, 2026",
    published: "2026-10-29",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Before a customer calls you, they search for you. If they cannot find a proper website, most of them move on to a competitor who has one. A professional website is not decoration — it is a salesperson that works 24 hours a day, 7 days a week, without asking for a salary.",
      },
      {
        kind: "image",
        src: "/blog-images/how-a-professional-website-brings-more-customers.jpg",
        alt: "A business owner shows a customer the shop website on a laptop",
      },
      { kind: "h2", text: "1. It builds trust in seconds" },
      {
        kind: "p",
        text: "People judge a business by its website within seconds. A clean, modern website with your services, photos of real work, and customer reviews tells a visitor one thing: this business is serious. Social media profiles help, but a profile is rented space — your website is property you own.",
      },
      { kind: "h2", text: "2. Your business stays open 24/7" },
      {
        kind: "p",
        text: "Your shop may close at night, but your website does not. Customers can view your services, check your prices, and send an inquiry at midnight. With WhatsApp buttons and a contact form, every visit can become a conversation — even while you sleep.",
      },
      { kind: "h2", text: "3. It answers questions before customers ask" },
      {
        kind: "p",
        text: "How much does it cost? Where are you located? Do you offer this service? A good website answers these questions upfront. That means fewer repetitive messages for you, and faster decisions for your customers.",
      },
      { kind: "h2", text: "4. Google sends you customers who are already looking" },
      {
        kind: "p",
        text: "When someone searches for a service in their city, Google shows them websites, not social media posts. A website optimized for search puts your business in front of people at the exact moment they want to buy. This is why businesses with websites keep getting inquiries long after their social media posts stop reaching people.",
      },
      { kind: "h2", text: "5. It makes your other marketing work harder" },
      {
        kind: "p",
        text: "Every Instagram post, every ad, every business card should send people somewhere. If that somewhere is a professional website with a clear booking or contact step, more of those visitors become customers. Without it, attention leaks away.",
      },
      { kind: "h2", text: "What every business website should include" },
      {
        kind: "list",
        items: [
          "A clear description of your services",
          "Photos of your real work",
          "Customer reviews",
          "A WhatsApp button and a simple contact form",
          "Your location and opening hours",
          "Fast loading on mobile phones",
        ],
      },
      { kind: "h2", text: "The bottom line" },
      {
        kind: "p",
        text: "A website does not replace your work — it multiplies it. It takes the quality you already deliver and shows it to more people, day and night. If your business still runs on social media alone, you are leaving customers on the table.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build fast, modern business websites — and we start with a free homepage concept, so you can see the design before you commit to anything. If you want more customers finding you online, that is the first step.",
      },
    ],
  },
  {
    slug: "how-much-does-a-business-website-cost-in-2026",
    title: "How Much Does a Business Website Cost in 2026? A Clear, Honest Price Guide",
    description:
      "How much does a business website cost in 2026? See real price ranges, what drives the cost, and how to avoid hidden fees — before you pay a cent.",
    date: "October 30, 2026",
    published: "2026-10-30",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Ask ten web designers what a business website costs and you will get ten different answers. One quotes $200, another quotes $10,000, and both insist they are right. No wonder so many business owners delay the decision — not because they doubt a website helps, but because nobody gives them a straight answer on price.",
      },
      {
        kind: "image",
        src: "/blog-images/how-much-does-a-business-website-cost-in-2026.jpg",
        alt: "A business owner checks website prices on a laptop at his desk",
      },
      {
        kind: "p",
        text: "Here is the straight answer: in 2026, a professional small-business website typically costs between a few hundred dollars and $5,000. A simple, well-built site for a local business sits at the lower end. A larger site with online booking, many pages, or custom features sits higher. Anything far outside that range deserves a second look.",
      },
      {
        kind: "h2",
        text: "The Short Answer: Realistic Price Ranges",
      },
      {
        kind: "list",
        items: [
          "DIY website builders ($0–$30/month): Tools like Wix or Squarespace look cheap, but you build it yourself and the monthly fee never stops. Over three years, that \"cheap\" site often costs more than a professionally built one.",
          "Freelancer or small studio (a few hundred to a few thousand dollars): The sweet spot for most small businesses. You get a custom design, proper pages, contact forms, and basic search optimisation, built by someone who does this every day.",
          "Agency ($3,000–$10,000+): Bigger teams and longer processes. That makes sense for large companies, but for a local med spa, dental clinic, or law firm, it is usually more than you need.",
          "Custom web application ($5,000+): If your site needs logins, dashboards, or complex tools built from scratch, the price rises — because you are no longer buying a website, you are buying software.",
        ],
      },
      {
        kind: "p",
        text: "Most of the businesses CRAFTLOGIC works with — med spas, dentists, realtors, wedding planners, interior designers, law firms, and contractors — land comfortably in that range.",
      },
      {
        kind: "h2",
        text: "What Actually Drives the Price?",
      },
      {
        kind: "p",
        text: "A website is not one product with one price — each decision below moves the number:",
      },
      {
        kind: "p",
        text: "Number of pages. A five-page site (home, services, about, gallery, contact) costs less than a twenty-page site. Every extra page needs design, writing, and testing.",
      },
      {
        kind: "p",
        text: "Design quality. A template tweaked with your logo is cheaper than a design built around your brand, photos, and customers. The difference shows in the first three seconds a visitor spends on your site.",
      },
      {
        kind: "p",
        text: "Features. A simple contact form is standard. Online booking, payment collection, a gallery, a blog, or a quote calculator each add work — and each can bring in real revenue. A booking system that fills empty slots pays for itself quickly.",
      },
      {
        kind: "p",
        text: "Content and photos. Someone has to write clear, persuasive text and prepare images that look professional. If that work is included, the price reflects it. If not, you will be doing it yourself late at night.",
      },
      {
        kind: "p",
        text: "Search optimisation (SEO). A site Google can find, read, and rank needs proper structure, fast loading, and local signals. That is the difference between a website and a website that brings customers.",
      },
      {
        kind: "h2",
        text: "The Hidden Costs Nobody Mentions",
      },
      {
        kind: "p",
        text: "The build price is only part of the story. Before you agree to anything, ask about:",
      },
      {
        kind: "list",
        items: [
          "Domain name: usually $10–$20 per year.",
          "Hosting: $5–$30 per month for a small business site.",
          "Maintenance and updates: software, security, and small fixes. Some providers charge monthly; others include a period of support.",
          "Changes after launch: adding a page or updating prices later should have a clear, small cost — not a surprise invoice.",
        ],
      },
      {
        kind: "p",
        text: "If a quote seems suspiciously cheap, one of these costs is usually hiding behind it.",
      },
      {
        kind: "h2",
        text: "What Does a Small Business Actually Need?",
      },
      {
        kind: "p",
        text: "Forget the biggest package. Most local businesses need the same solid foundation:",
      },
      {
        kind: "list",
        items: [
          "A homepage that says, in seconds, what you do, who you serve, and what to do next.",
          "A services page that answers the questions customers always ask.",
          "Proof — real photos, genuine reviews, and examples of your work.",
          "An easy way to contact or book you, on every page, on any phone.",
          "Speed and mobile-friendliness, because most of your customers will visit on their phones.",
        ],
      },
      {
        kind: "p",
        text: "Take a med spa. Its clients do not need a twenty-page website. They need treatments, prices, real results, and a booking button that works. A focused five-to-seven-page site does that job.",
      },
      {
        kind: "h2",
        text: "Cheap vs. Right: What a $100 Website Really Costs You",
      },
      {
        kind: "p",
        text: "A $100 website is not a bargain if it loads slowly, looks unfinished, and never appears on Google. Customers judge your business by your website in seconds. A site that looks cheap quietly tells visitors your service might be cheap too — and the customers you lose never tell you why they left.",
      },
      {
        kind: "p",
        text: "The real question is not \"what is the cheapest website?\" It is \"what does a website that brings customers cost?\" For most small businesses: a few hundred to a few thousand dollars, once — for an asset that works every day, all year.",
      },
      {
        kind: "h2",
        text: "How to Get an Exact Quote Without Surprises",
      },
      {
        kind: "p",
        text: "Before you pay anyone, ask for three things: a fixed, all-inclusive price in writing; a list of exactly which pages and features are included; and a preview of the design before the final build. If a provider cannot show you your homepage first, keep looking.",
      },
      {
        kind: "p",
        text: "That is exactly how CRAFTLOGIC works. You see a free homepage concept first — the real design for your business, not a generic mockup. Only when you like it do we agree on an exact, all-inclusive quote, with no hidden costs. You know the full price before you spend anything.",
      },
      {
        kind: "h2",
        text: "Final Word",
      },
      {
        kind: "p",
        text: "A business website in 2026 is not a luxury purchase. It is where customers check you, compare you, and decide whether to contact you. The right budget buys a fast, professional site that brings bookings — not the cheapest option, and not the most expensive one.",
      },
      {
        kind: "p",
        text: "Ready to see what your website could look like? Visit CRAFTLOGIC at https://craftlogic.live/ and get in touch through the contact page to claim your free homepage concept. You will see the design first, get an exact quote, and decide with zero pressure.",
      },
    ],
  },
  {
    slug: "5-pages-every-business-website-must-have",
    title: "5 Pages Every Business Website Must Have (And What Each One Should Say)",
    description:
      "Every business website needs these 5 pages: Home, Services, About, Proof, and Contact. Learn what each page must say to turn visitors into customers.",
    date: "October 31, 2026",
    published: "2026-10-31",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Most small business websites fail for a simple reason: they are missing the pages customers actually look for. A visitor lands on your site, cannot find what they need within seconds, and leaves — often to a competitor whose website answers their questions faster.",
      },
      {
        kind: "image",
        src: "/blog-images/5-pages-every-business-website-must-have.jpg",
        alt: "A laptop showing a clean multi-page business website",
      },
      {
        kind: "p",
        text: "You do not need twenty pages. You need five, done well. Here they are.",
      },
      {
        kind: "h2",
        text: "1. A Homepage That Says What You Do in Five Seconds",
      },
      {
        kind: "p",
        text: "Your homepage is your shop window. A new visitor should understand three things immediately: what you offer, who it is for, and what to do next.",
      },
      {
        kind: "p",
        text: "A dental clinic's homepage, for example, should not open with a vague slogan. It should say something like: \"Gentle family dentistry in Manchester — same-week appointments, all ages welcome,\" followed by one clear button: \"Book an Appointment.\"",
      },
      {
        kind: "p",
        text: "Three rules for a strong homepage:",
      },
      {
        kind: "list",
        items: [
          "One main headline that names your service and your area.",
          "One clear action button, visible without scrolling.",
          "A short trust signal — a review score, years in business, or number of happy customers.",
        ],
      },
      {
        kind: "p",
        text: "If a visitor has to guess what you do, your homepage is not working.",
      },
      {
        kind: "h2",
        text: "2. A Services Page That Answers Real Questions",
      },
      {
        kind: "p",
        text: "Customers do not search for \"services.\" They search for answers: \"How much does teeth whitening cost?\" \"Do you offer bridal makeup trials?\" \"Can a plumber fix a burst pipe on Sunday?\"",
      },
      {
        kind: "p",
        text: "Your services page should list each service separately, with a plain description of what it includes, who it is for, and what happens next. A med spa, for instance, should give each treatment its own section — what it does, how long it takes, and how to book — instead of hiding everything behind one vague \"Treatments\" heading.",
      },
      {
        kind: "p",
        text: "This page also does heavy work for Google. When each service has its own clear section, your website can show up for the exact searches your customers type. A page that simply says \"we do everything\" ranks for nothing.",
      },
      {
        kind: "h2",
        text: "3. An About Page That Builds Trust",
      },
      {
        kind: "p",
        text: "People buy from people they trust, especially for high-value services like law, dentistry, real estate, or wedding planning. Your About page is where that trust is built.",
      },
      {
        kind: "p",
        text: "It does not need your life story. It needs three things: who you are, why you do this work, and proof that you are real. Real photos of you and your team beat stock photos every time. A short story — why you started, what you care about — makes you memorable. Credentials, years of experience, and local roots make you believable.",
      },
      {
        kind: "p",
        text: "A wedding planner who writes \"I planned my first wedding in my own garden in 2016, and I have planned over 120 since\" will win more enquiries than one whose About page says only \"we create unforgettable moments.\"",
      },
      {
        kind: "h2",
        text: "4. A Proof Page: Reviews, Results, and Real Work",
      },
      {
        kind: "p",
        text: "Customers today check proof before they contact you. If your website has no reviews, no photos of real work, and no results, visitors assume there is nothing to show — even when your work is excellent.",
      },
      {
        kind: "p",
        text: "Dedicate one page to proof: genuine customer reviews, before-and-after photos where relevant, and short examples of past work. A contractor can show three finished kitchen renovations with a sentence about each. A realtor can show recently sold homes. An interior designer can show a room transformation with a note on what the client asked for.",
      },
      {
        kind: "p",
        text: "Keep it honest and specific. \"We helped a family dental practice in Leeds double its online bookings in four months\" is believable. \"We are the best in the country\" is not.",
      },
      {
        kind: "h2",
        text: "5. A Contact Page That Makes Reaching You Effortless",
      },
      {
        kind: "p",
        text: "This is the page that turns interest into enquiries — and it is the page most businesses get wrong. A contact page should never be just an email address buried at the bottom of the site.",
      },
      {
        kind: "p",
        text: "Every contact page needs:",
      },
      {
        kind: "list",
        items: [
          "A simple form (name, phone or email, message) that works on a mobile phone.",
          "A phone number or WhatsApp button for people who prefer to call.",
          "Your service area and opening hours, so nobody wonders whether you serve their town.",
          "A note on what happens next — for example, \"We reply within one working day.\"",
        ],
      },
      {
        kind: "p",
        text: "Test it yourself on your phone. If the form is hard to fill in, or you never receive the test message, you are losing customers silently.",
      },
      {
        kind: "h2",
        text: "The Mistake to Avoid: Pages Nobody Asked For",
      },
      {
        kind: "p",
        text: "Many businesses add pages they think look impressive — a long company history, a blog nobody updates, a gallery with no captions. Each extra page that adds no value dilutes the five that matter. Start with the five core pages, make them excellent, and add more only when customers actually ask for the information.",
      },
      {
        kind: "h2",
        text: "What This Looks Like in Practice",
      },
      {
        kind: "p",
        text: "Imagine a small law firm. Its homepage says \"Immigration lawyers in Birmingham — free 15-minute consultation.\" Its services page explains each visa route in plain language. Its About page introduces the two solicitors by name. Its proof page shows client reviews and successful case types. Its contact page has a working form and a promise to reply within one working day. That firm does not need a bigger website. It needs those five pages, done properly — and it will win enquiries over competitors with far larger sites.",
      },
      {
        kind: "h2",
        text: "Your Website Should Work as Hard as You Do",
      },
      {
        kind: "p",
        text: "A business website is not a brochure. It is a salesperson that works 24 hours a day, answers questions before customers ask, and turns visitors into enquiries while you are busy doing the actual work. If your site is missing any of these five pages, it is leaving customers on the table.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build fast, modern business websites around exactly this structure — clear, simple, and designed to bring enquiries, not just look good. We start with a free homepage concept, so you can see the design for your business before you commit to anything. If you would like that for your business, visit https://craftlogic.live/ and get in touch through the contact page — we would be glad to show you what your website could look like.",
      },
    ],
  },
  {
    slug: "why-your-website-must-load-in-under-2-seconds",
    title: "Why Your Website Must Load in Under 2 Seconds (And How to Fix a Slow One)",
    description:
      "A slow website quietly loses customers every day. Learn why speed matters, what slows your site down, and the simple fixes that bring visitors back.",
    date: "November 1, 2026",
    published: "2026-11-01",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "When someone searches for your business, they are usually ready to act — to book an appointment, get a quote, or find your opening hours. They tap your link — and then they wait.",
      },
      {
        kind: "image",
        src: "/blog-images/why-your-website-must-load-in-under-2-seconds.jpg",
        alt: "A customer waits for a website to load on a phone in a cafe",
      },
      {
        kind: "p",
        text: "If your page takes too long to appear, most of them will not wait — they will go back and open a competitor instead. A fast website feels professional and reliable. A slow one feels careless, even if your real work is excellent.",
      },
      {
        kind: "h2",
        text: "Visitors Decide in Seconds, Not Minutes",
      },
      {
        kind: "p",
        text: "Most people visit websites on their phones, often while busy — on a lunch break or between jobs. They judge almost instantly: if the page loads quickly and looks clear, they stay; if it stalls or jumps around as it loads, they leave.",
      },
      {
        kind: "p",
        text: "This is true for every business. A patient with a toothache does not want to fight a slow dentist's page. A couple planning a wedding does not want to wait for a planner's gallery. A homeowner with a leaking roof certainly does not want to wait. In each case, speed is the first impression — before your services, prices, or reviews get a chance.",
      },
      {
        kind: "h2",
        text: "What a Slow Website Really Costs Your Business",
      },
      {
        kind: "p",
        text: "A slow website does not just feel annoying. It quietly costs you enquiries, bookings, and sales.",
      },
      {
        kind: "p",
        text: "Imagine a med spa. A visitor finds it on Google and wants to book a facial, but the booking page loads slowly and the photos appear one by one. The visitor gives up and books with another clinic whose site opened instantly — a customer the first clinic never even knew it lost.",
      },
      {
        kind: "p",
        text: "The same happens for a contractor. A homeowner compares two builders: one site opens fast, shows past work clearly, and has a simple contact form; the other is slow and looks broken on a phone. Guess which one gets the call.",
      },
      {
        kind: "p",
        text: "Every lost visitor is a lost enquiry you never see in your inbox. Over weeks and months, that adds up to real money — all because the website was too slow to do its job.",
      },
      {
        kind: "h2",
        text: "The 5 Most Common Reasons Websites Load Slowly",
      },
      {
        kind: "p",
        text: "Most slow websites suffer from the same few problems:",
      },
      {
        kind: "list",
        items: [
          "Images that are too large. Photos straight from a camera can be many times bigger than a website needs. A page full of them takes far longer to load, especially on mobile data.",
          "Too many plugins and add-ons. Each extra tool — pop-ups, chat widgets, sliders, tracking scripts — adds loading time, and many sites never remove the ones they no longer use.",
          "Slow or overcrowded hosting. Cheap shared hosting means your site shares resources with many others, so it slows down exactly when traffic rises.",
          "No caching. Caching lets a browser save parts of your site so repeat visitors do not have to download everything again. Without it, every visit starts from zero.",
          "Heavy design elements. Auto-playing videos, large animations, and complicated layouts look impressive, but they can cripple speed — especially on a phone.",
        ],
      },
      {
        kind: "p",
        text: "The good news is that none of these problems are permanent. All of them can be fixed.",
      },
      {
        kind: "h2",
        text: "How to Check Your Website Speed in 2 Minutes",
      },
      {
        kind: "p",
        text: "You do not need technical skills to check your speed. Open Google's free PageSpeed Insights tool, enter your website address, and run the test. It gives separate mobile and desktop scores, plus a list of what is slowing the page down.",
      },
      {
        kind: "p",
        text: "Do not chase a perfect score. Focus on the real experience: how long does the main content take to appear, and does it feel smooth on a phone? Also try opening your site on mobile data, not Wi-Fi — that is how many customers will see it first.",
      },
      {
        kind: "h2",
        text: "Simple Fixes That Make the Biggest Difference",
      },
      {
        kind: "p",
        text: "Here are the fixes that usually help the most:",
      },
      {
        kind: "list",
        items: [
          "Compress images before uploading, using modern formats. Keep photos sharp, but not oversized.",
          "Load images only when needed, so pictures lower down the page do not slow the first screen.",
          "Remove plugins and widgets you do not use, and keep only the tools that genuinely help customers.",
          "Use caching and a good hosting plan, so your site stays fast even when several people visit at once.",
          "Keep the design clean. A clear layout with one strong call to action loads faster — and converts better — than a cluttered page full of effects.",
        ],
      },
      {
        kind: "p",
        text: "Test again after each change — small improvements add up quickly.",
      },
      {
        kind: "h2",
        text: "Speed Is Also a Google Ranking Factor",
      },
      {
        kind: "p",
        text: "Speed matters for search rankings too. Google prefers websites that give a good experience, especially on mobile, so a fast site is more likely to rank well than a slow one with similar content.",
      },
      {
        kind: "p",
        text: "So speed and visibility work together: a faster site ranks better, gets found by more people, and keeps them because it loads quickly. A slow site does the opposite — it ranks lower and loses many of the visitors it does get.",
      },
      {
        kind: "p",
        text: "Speed alone will not bring customers — you still need clear services, real photos, and honest reviews.",
      },
      {
        kind: "h2",
        text: "The Bottom Line",
      },
      {
        kind: "p",
        text: "Your website should work as hard as you do: open fast, look professional on a phone, and make it easy to contact you within seconds. If it takes too long, customers will simply choose someone faster — no matter how good your work is.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build fast, modern business websites that are designed around one goal: turning visitors into enquiries. If you would like to see how fast and clear your new homepage could look, ask us for a free homepage concept — you can judge the design before you decide anything. Then get in touch through the contact page on craftlogic.live. There is no cost and no pressure, just a design you can see for yourself.",
      },
    ],
  },
  {
    slug: "how-a-booking-system-saves-hours-every-week",
    title: "How a Booking System Saves Hours Every Week for Your Business",
    description:
      "Discover how an online booking system saves hours every week, cuts phone tag and no-shows, and turns your website into a calendar that books while you work.",
    date: "November 3, 2026",
    published: "2026-11-03",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "If you run a service business, you already know the pattern. The phone rings while you are with a client. A message arrives on Instagram asking for a price and a time slot. By Friday, you have spent hours just managing bookings — hours you could have spent serving customers or growing the business.",
      },
      {
        kind: "image",
        src: "/blog-images/how-a-booking-system-saves-hours-every-week.jpg",
        alt: "A salon receptionist shows a booking calendar on a tablet",
      },
      {
        kind: "p",
        text: "An online booking system changes that. Your website takes the booking, confirms it, reminds the customer, and updates your calendar automatically. Below, we explain where those saved hours come from, what a good system must include, and how med spas, clinics, salons, planners, and contractors use it.",
      },
      {
        kind: "h2",
        text: "The Hidden Cost of Phone and Message Bookings",
      },
      {
        kind: "p",
        text: "Phone bookings look free, but they are expensive in time. Think about a single appointment booked by phone or direct message. You answer, discuss services, check your diary, suggest times, wait for a reply, confirm, and then write it down. If the customer misses your call, the whole cycle starts again. Ten bookings a week can easily eat five hours of back-and-forth.",
      },
      {
        kind: "p",
        text: "Messages are even slower. A customer asks on Instagram, \"Are you free on Saturday?\" You reply hours later, they ask about 2 pm, and by the time you agree, a day has passed — sometimes after the customer has already booked with a faster competitor.",
      },
      {
        kind: "p",
        text: "A booking system removes this entire conversation. The customer sees your real availability, picks a time, and books it in under a minute, even at 11 pm when your business is closed.",
      },
      {
        kind: "h2",
        text: "What an Online Booking System Actually Does",
      },
      {
        kind: "p",
        text: "An online booking system is simply a booking page on your website, connected to your calendar. It shows your services, their prices and durations, and the time slots that are actually free. The customer chooses a service, chooses a time, enters their name and phone number, and receives an instant confirmation.",
      },
      {
        kind: "p",
        text: "Behind the scenes, three things happen automatically: the slot is blocked so nobody else can book it, the customer gets a confirmation and a reminder, and you get a clean daily schedule without typing anything into a diary. Some systems also take a deposit at booking, which further reduces cancellations.",
      },
      {
        kind: "h2",
        text: "Where Those Saved Hours Come From",
      },
      {
        kind: "p",
        text: "The time savings are real because they come from several small jobs disappearing at once:",
      },
      {
        kind: "list",
        items: [
          "No more phone tag. Customers no longer need to call to ask, \"What times do you have?\" They see the answer themselves and book directly. For a busy med spa or dental clinic taking 20 to 30 bookings a week, this alone can save three to four hours.",
          "No double-bookings or diary errors. Hand-written bookings invite mistakes — two clients in one slot, a wrong date, a missed name. An automatic system blocks each slot the moment it is booked.",
          "Automatic reminders do the chasing. Many missed appointments happen simply because the customer forgot. Automatic reminders a day before cut no-shows sharply, so there are fewer empty chairs and fewer frantic calls to fill a gap.",
          "Less admin at the end of the day. There is no pile of messages to answer and no notebook to copy into a calendar. Your day starts with a ready-made appointment list.",
        ],
      },
      {
        kind: "p",
        text: "Take a wedding planner: instead of ten messages to arrange a consultation, she shares one booking link, the couple picks a slot, and her calendar fills itself. A contractor can do the same for site visits and quotes.",
      },
      {
        kind: "h2",
        text: "Fewer No-Shows, Fuller Calendars",
      },
      {
        kind: "p",
        text: "A booking system also protects your income. Empty appointments are lost money you cannot recover, but a customer who books online and receives a reminder is far more likely to turn up, or to reschedule in time for someone else to take the slot.",
      },
      {
        kind: "p",
        text: "A small deposit at booking separates serious customers from casual enquiries. For high-value services such as aesthetic treatments or renovation consultations, this alone can save a great deal of wasted appointment time over a year.",
      },
      {
        kind: "p",
        text: "It also captures evening bookings. Many customers search and book in the evening; if booking requires a phone call, they wait — or go elsewhere. If your website books for you, you can wake up to new appointments that arrived overnight.",
      },
      {
        kind: "h2",
        text: "What a Good Booking Page Must Include",
      },
      {
        kind: "p",
        text: "A good booking page is simple and trustworthy. It shows your services clearly, with honest prices and durations, so customers do not need to ask. It works perfectly on a phone, because most customers will book from one, and it asks only for name, phone number, and service — a long form puts people off.",
      },
      {
        kind: "p",
        text: "It confirms the booking instantly, sends a reminder before the appointment, and looks like part of your business, with your name and branding, so customers trust it — far more than a form on a stranger's platform.",
      },
      {
        kind: "p",
        text: "Social media is excellent for discovery, but a poor place to manage bookings: messages get buried, comments get missed, and nobody can see your real availability. Your website is always open and always accurate. You can read more about what we build for service businesses at CRAFTLOGIC (https://craftlogic.live/).",
      },
      {
        kind: "h2",
        text: "How to Start Without Changing How You Work",
      },
      {
        kind: "p",
        text: "You do not need to rebuild your business to add online booking. Start with your most-booked service and one rule: every new appointment for that service goes through the booking page. Keep the phone line for customers who prefer it, and let the system handle the rest.",
      },
      {
        kind: "p",
        text: "Then expand to your other services, reminders, and deposits for high-value appointments.",
      },
      {
        kind: "h2",
        text: "Stop Spending Your Week on Bookings",
      },
      {
        kind: "p",
        text: "Every hour spent chasing messages is an hour not spent with paying customers. A simple booking system gives those hours back, week after week, while reducing no-shows and capturing bookings while you sleep.",
      },
      {
        kind: "p",
        text: "If you would like to see how this could look for your business, we offer a free homepage concept — a preview of your new website, including a booking page designed around your services, before you commit to anything. Just visit our contact page and tell us about your business.",
      },
    ],
  },
  {
    slug: "how-to-get-more-customers-from-google",
    title: "How to Get More Customers From Google (Without Paying for Ads)",
    description:
      "Learn how small businesses get more customers from Google for free: a complete profile, a fast website, and honest reviews that turn searches into calls.",
    date: "November 4, 2026",
    published: "2026-11-04",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Before a customer calls you, they search for you. They type your service and their city into Google — 'salon near me', 'plumber in Islamabad', 'best dentist nearby' — and they pick from what Google shows them. The businesses that win those searches do not always pay for ads. They win because Google trusts them, and customers trust what they see. Here is how a small business gets more customers from Google, for free, step by step.",
      },
      {
        kind: "image",
        src: "/blog-images/how-to-get-more-customers-from-google.jpg",
        alt: "A happy customer who found a local shop on his phone is welcomed by the shop owner",
      },
      { kind: "h2", text: "1. Start with your free Google Business Profile" },
      {
        kind: "p",
        text: "When someone searches for a service nearby, Google first shows a map with three businesses. That map comes from your free Google Business Profile — not from your website, and not from social media. Fill it in completely: your correct phone number, opening hours, services, service area, and real photos of your work or your shop. A profile with missing hours or no photos tells Google — and customers — that the business may not be serious. A complete profile tells both that you are real and open for business.",
      },
      {
        kind: "p",
        text: "If you serve customers at their homes, like a contractor or a cleaning service, set a service area instead of a shop address. The goal is simple: when Google shows you, the customer should see everything they need to call you.",
      },
      {
        kind: "callout",
        title: "Key point",
        text: "Complete your free Google Business Profile first — it is the map result customers see before your website.",
      },
      { kind: "h2", text: "2. Your website must answer the search" },
      {
        kind: "p",
        text: "The map gets you noticed. Your website gets you chosen. When a customer clicks through, they want answers fast: what do you offer, how much does it cost, where do you work, and how do I contact you?",
      },
      {
        kind: "p",
        text: "One page per service works best. A salon should have a page for haircuts, a page for bridal, a page for facials — each one saying clearly what it includes and who it is for. A contractor should have a page for each service and each area served. Vague pages that say 'we do everything' answer nothing, so customers leave.",
      },
      {
        kind: "p",
        text: "Your website must also load fast and work perfectly on a phone, because most Google searches now happen on phones. A slow site loses the customer that the search just sent you.",
      },
      {
        kind: "image",
        src: "/blog-images/google-post-website.jpg",
        alt: "A customer browsing a local business website on her phone inside a bright shop",
      },
      { kind: "h2", text: "3. Reviews are your best salespeople" },
      {
        kind: "p",
        text: "When two businesses look similar, customers pick the one with better reviews. Reviews are proof from real people, and Google treats them as a sign of trust too.",
      },
      {
        kind: "p",
        text: "Ask for a review on the day the job is finished, while the customer is still happy. Send a short message with a direct link to your Google review page. Most happy customers will help if you simply ask — the mistake is never asking at all.",
      },
      {
        kind: "p",
        text: "Reply to every review, good or bad. A polite reply to a bad review shows future customers how you handle problems, and that often matters more than the complaint itself. Never pay for fake reviews: Google removes them, and one exposed fake review damages trust far more than a missing review ever could.",
      },
      {
        kind: "image",
        src: "/blog-images/google-post-reviews.jpg",
        alt: "A happy customer leaving a five-star Google review on her phone inside a salon",
      },
      {
        kind: "callout",
        title: "Remember",
        text: "Ask for the review on the day the job is finished, while the customer is still happy.",
      },
      { kind: "h2", text: "4. Write answers to the questions customers actually ask" },
      {
        kind: "p",
        text: "Customers do not search in business language. Nobody searches for 'bespoke solutions for your property needs'. They search for 'how much does a kitchen renovation cost', 'dentist open on Sunday near me', or 'best salon for bridal makeup'.",
      },
      {
        kind: "p",
        text: "Write pages that answer those real questions: prices, steps, worries, and what happens after booking. Each honest answer is a page Google can show to someone at the exact moment they want to buy. This is also how your website keeps working for you months after you publish it, without paying for every click.",
      },
      { kind: "h2", text: "5. Turn visits into enquiries" },
      {
        kind: "p",
        text: "Traffic alone is not customers. When a visitor arrives, the next step must be obvious and easy: a click-to-call button, a WhatsApp button, a short booking form, or a 'Get a quote' button. Ask only for name, phone number, and service — a long form puts people off.",
      },
      {
        kind: "p",
        text: "Then reply fast. A customer who messages three businesses usually hires the one that replies first. Speed is part of the service now.",
      },
      {
        kind: "callout",
        title: "Takeaway",
        text: "Traffic alone is not customers — make the next step obvious and reply fast.",
      },
      { kind: "h2", text: "How long does it take?" },
      {
        kind: "p",
        text: "Be honest with yourself: free Google traffic is not instant. Most businesses see early signs in one to three months, and steadier enquiries in three to six months of consistent work. Paid ads bring visitors within days, but the moment you stop paying, the visitors stop too. Free results keep working after the work is done — that is why they are worth building. You can read more about what we build for service businesses at CRAFTLOGIC (https://craftlogic.live/).",
      },
      { kind: "h2", text: "Start with the free step" },
      {
        kind: "p",
        text: "If you would like to see how this could look for your business, we offer a free homepage concept — a preview of your new website, designed around your services, before you commit to anything. Just visit our contact page and tell us about your business.",
      },
    ],
  },
  {
    slug: "how-patients-find-a-dentist-online",
    title: "How Patients Find a Dentist Online in 2026 (And What Your Practice Website Must Do)",
    description:
      "Most patients Google a dentist before they book. Learn how patients find a dentist online in 2026 — and what your practice website must do to win them.",
    date: "November 6, 2026",
    published: "2026-11-06",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A tooth hurts. A family moves to a new area. Someone finally decides to fix their smile.",
      },
      {
        kind: "p",
        text: "In 2026, almost none of these people start by walking past your clinic. They start with a search.",
      },
      {
        kind: "p",
        text: "A 2025 survey of nearly 4,000 US adults found that 56% began their search for a healthcare provider on Google. And the pattern is the same for dentists: patients search, compare a short list, and only then check the website before they book.",
      },
      {
        kind: "callout",
        text: "Your next patient is probably searching right now — 'dentist near me' — and your website decides whether they pick you or the practice next door.",
      },
      {
        kind: "image",
        src: "/blog-images/how-patients-find-a-dentist-online.jpg",
        alt: "A bright modern dental reception with a patient booking an appointment on her phone",
      },
      { kind: "h2", text: "Step 1: The search — 'dentist near me'" },
      {
        kind: "p",
        text: "Patients rarely search for a practice name. They search for a need and a place.",
      },
      {
        kind: "p",
        text: "Typical searches look like this: 'dentist near me', 'emergency dentist', 'dental implants cost', 'dentist accepting new patients', 'Invisalign near me'.",
      },
      {
        kind: "p",
        text: "Google answers with a map and three practices first, then a list of websites. This is the moment that decides everything. If your practice is not in that map pack, most searchers never scroll far enough to find you.",
      },
      {
        kind: "callout",
        text: "Patients search by problem and procedure ('implants cost', 'chipped tooth') as often as by the word 'dentist' — so each treatment needs its own page.",
      },
      { kind: "h2", text: "Step 2: The comparison — reviews decide in seconds" },
      {
        kind: "p",
        text: "Once Google shows three practices, patients compare them in seconds. The deciding factors are simple: star rating, recent reviews, distance, and price or insurance.",
      },
      {
        kind: "p",
        text: "The numbers are clear. In the same 2025 survey, 79% of adults read reviews before choosing a provider, and 53% would not even consider a practice with fewer than four stars. Google reviews carry the most weight of all.",
      },
      {
        kind: "p",
        text: "Recent reviews matter most. Patients trust a review written last month far more than one from two years ago. A steady flow of new reviews beats a big pile of old ones.",
      },
      {
        kind: "callout",
        text: "Ask every happy patient for a review on the day of their visit — a short text link right after the appointment works best.",
      },
      { kind: "h2", text: "Step 3: AI answers are the new front door" },
      {
        kind: "p",
        text: "Something new happened in 2026. Patients now ask AI tools to recommend a dentist — and the numbers jumped fast.",
      },
      {
        kind: "p",
        text: "A BrightLocal 2026 survey found 45% of US consumers had used ChatGPT or another AI tool for local business recommendations, up from just 6% a year earlier. ChatGPT was the most-used tool, followed by Google's AI Mode.",
      },
      {
        kind: "p",
        text: "Here is the good news: AI answers are built from the same things Google already rewards. A complete Google Business Profile, clear treatment pages, consistent practice details everywhere online, and real reviews. Fix the basics, and you show up in AI answers too.",
      },
      {
        kind: "callout",
        text: "AI tools can only recommend what they can read — if your treatments and prices exist only in a photo of a price list, AI cannot see them. Put them in real text on your website.",
      },
      { kind: "h2", text: "Step 4: The website check — where patients confirm their choice" },
      {
        kind: "p",
        text: "After the map and the reviews, patients open your website to confirm the decision. In the survey, 44% said a practice's website influences their choice.",
      },
      {
        kind: "p",
        text: "At this point they are looking for four things: proof you are real, the treatments they need, the cost or insurance you accept, and a fast way to book.",
      },
      {
        kind: "p",
        text: "A slow, outdated website breaks the trust your reviews just built. A clean, fast website with real photos of your team, your treatments, and your clinic closes the decision.",
      },
      { kind: "h2", text: "Step 5: The booking — make it easy, or lose them" },
      {
        kind: "p",
        text: "This is where most practices quietly lose patients. A patient who has already decided should never have to phone during office hours, wait for a callback, or fill in a long form before seeing a free time.",
      },
      {
        kind: "p",
        text: "Give every treatment its own page, in the words patients use, with the price or accepted plans and a way to book online. One dental practice tracked 360 of 821 enquiries coming through online booking alone — a channel that did not exist for them before.",
      },
      {
        kind: "callout",
        text: "Show real appointment times on your website. Patients who can pick a slot directly are far more likely to actually show up than patients waiting for a callback.",
      },
      { kind: "h2", text: "What your practice website must do in 2026" },
      {
        kind: "p",
        text: "Here is the short checklist. If your website does all six, you are ahead of most practices in your area.",
      },
      {
        kind: "list",
        items: [
          "A complete, accurate Google Business Profile, linked to your website.",
          "One page per treatment, written in the words patients type.",
          "Real reviews, asked for after every visit, and replied to.",
          "Prices or insurance information in real text, not in a photo.",
          "A fast website that loads in under two seconds on a phone.",
          "Online booking with real time slots — no phone tag, no waiting.",
        ],
      },
      {
        kind: "callout",
        text: "You cannot move your clinic closer to every patient. But you can be the most relevant, most trusted practice Google shows them — and that is a choice you control.",
      },
      { kind: "h2", text: "Your practice deserves to be found" },
      {
        kind: "p",
        text: "Patients are already searching for a dentist like you. The question is only whether they find you first — and whether your website turns that search into a booked appointment.",
      },
      {
        kind: "p",
        text: "A professional website works for your practice 24/7: it answers patient questions, shows your reviews, and books appointments while you are with patients.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC (https://craftlogic.live/), we build fast, modern websites for dental practices and other local businesses — designed to be found on Google, trusted in seconds, and easy to book from.",
      },
      {
        kind: "p",
        text: "We start with a free homepage concept — a real preview of your new homepage, made for your practice, before you pay anything. If you like it, we build the full website. If not, you keep the idea and walk away.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your practice. Your next patient is already searching.",
      },
    ],
  },
  {
    slug: "how-a-salon-gets-found-on-google-maps",
    title: "How a Salon Gets Found on Google Maps (and Fills Its Appointment Book)",
    description:
      "How does a salon get found on Google Maps? A complete profile, real photos, fresh reviews and a working booking button turn 'salon near me' into appointments.",
    date: "November 6, 2026",
    published: "2026-11-06",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Picture this. A woman moves to a new area. She opens Google Maps, types 'hair salon near me', and picks from the three salons at the top.",
      },
      {
        kind: "p",
        text: "She never visits a website first. She never scrolls a feed. The map decides.",
      },
      {
        kind: "p",
        text: "Nearly half of all Google searches carry local intent — someone looking for something nearby. And the three map results at the top, the local 3-pack, take about 44% of all clicks on the first page.",
      },
      {
        kind: "p",
        text: "If your salon is not in those three, you are invisible to the person who was ready to book today.",
      },
      {
        kind: "image",
        src: "/blog-images/how-a-salon-gets-found-on-google-maps.jpg",
        alt: "A bright modern salon interior with a stylist working on a client's hair and a phone showing a Google Maps search",
      },
      { kind: "h2", text: "Why Google Maps decides who gets the booking" },
      {
        kind: "p",
        text: "Google ranks map results on three things: relevance, distance, and prominence.",
      },
      {
        kind: "p",
        text: "Relevance is how well your profile matches what the person searched. Distance is how close you are. Prominence is how well known your salon is — and Google says reviews count toward it.",
      },
      {
        kind: "p",
        text: "You cannot move your salon closer to every client. But relevance and prominence are fully in your hands.",
      },
      {
        kind: "p",
        text: "A salon two streets away with a complete profile, fresh photos, and fifty recent reviews will beat a closer salon with an empty listing every single time.",
      },
      {
        kind: "callout",
        text: "You cannot pay for a better spot on Google Maps. The free listing is earned — a complete profile, real photos, and honest reviews are what move you up.",
      },
      { kind: "h2", text: "Step 1 — Claim your free Google Business Profile" },
      {
        kind: "p",
        text: "Everything on Maps starts with one free listing: your Google Business Profile.",
      },
      {
        kind: "p",
        text: "Go to business.google.com and search for your salon name and town first. Many salons already have a listing that nobody has claimed — a customer or Google created it from public information.",
      },
      {
        kind: "p",
        text: "If one exists, claim it. If nothing exists, create it. It costs nothing and takes about an hour.",
      },
      {
        kind: "p",
        text: "Use your real salon name, exactly as it appears on your sign and your invoices. Do not add keywords like 'Best Hair Salon in Town' to the name — Google's own guidelines say that can get your profile suspended.",
      },
      { kind: "h2", text: "Step 2 — Pick the right category (this matters more than you think)" },
      {
        kind: "p",
        text: "Your primary category is the single strongest thing you type into the profile.",
      },
      {
        kind: "p",
        text: "Do not pick 'Beauty salon' if your real work is hair. Pick the most specific option Google offers — 'Hair salon', 'Nail salon', 'Barber shop' — whatever matches the service you want to be found for.",
      },
      {
        kind: "p",
        text: "Then add a few secondary categories for the other services you genuinely offer, like hair colouring or bridal styling. Only list services you really do. A wrong category brings the wrong enquiries — and eventually bad reviews.",
      },
      {
        kind: "p",
        text: "Not sure which category to pick? Search your main service plus your town, open the three salons already in the map results, and see which primary category they use.",
      },
      {
        kind: "callout",
        text: "Copy the category of the salon already ranking first for your service in your town — that is the category Google rewards for that search.",
      },
      { kind: "h2", text: "Step 3 — Fill in every service, with real prices" },
      {
        kind: "p",
        text: "An empty profile tells Google nothing. A full profile tells Google exactly who to show you to.",
      },
      {
        kind: "p",
        text: "List every service you offer, with a short description and a starting price where you can. Haircut, balayage, bridal hair, manicure, pedicure — each one is a separate chance to match a search.",
      },
      {
        kind: "p",
        text: "Add your real opening hours and keep them updated. Inaccurate hours are the worst mistake a salon can make on Google: they send a client to a locked door, and a locked door often becomes a one-star review.",
      },
      {
        kind: "p",
        text: "Add your phone number and your website link. Use the exact same name, address, and phone number on your profile as on your website, character for character. Google cross-checks them — if they do not match, Google trusts you less.",
      },
      { kind: "h2", text: "Step 4 — Photos of real work, not stock photos" },
      {
        kind: "p",
        text: "Clients choose a stylist with their eyes. Your photos are your portfolio, and they sit right on your listing.",
      },
      {
        kind: "p",
        text: "Upload photos of real work: a fresh balayage, a bridal updo, a clean fade, your chairs, your team at work. Ten or more photos is a good start — and keep adding new ones every month.",
      },
      {
        kind: "p",
        text: "Salons ranking in the local 3-pack average more than 50 reviews with a 4.5-star rating or higher. But photos are what make a client tap your listing instead of the one next to it.",
      },
      {
        kind: "p",
        text: "Stock photos of strangers do the opposite. Clients can tell, and so can Google.",
      },
      { kind: "h2", text: "Step 5 — Reviews are the tiebreaker" },
      {
        kind: "p",
        text: "When three salons sit side by side on the same street, reviews decide who gets the call.",
      },
      {
        kind: "p",
        text: "Almost half of consumers will not use a business with fewer than 20 reviews, and nearly a third only use businesses rated 4.5 stars or above (BrightLocal, 2026).",
      },
      {
        kind: "p",
        text: "The reviews that help most mention the service and the stylist by name: 'Sara did my balayage and it is perfect.' Those words tell Google what you are good at, and they tell the next client exactly what to expect.",
      },
      {
        kind: "p",
        text: "How do you get them? Ask at the right moment — right after the service, when the client is happiest, looking at her hair in the mirror.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day of the appointment, while the client is still smiling at the result. Two or three new reviews every week beat thirty old ones from last January.",
      },
      {
        kind: "p",
        text: "Never buy reviews, and never write your own. Google notices, and the punishment — lost visibility — is worse than having few reviews.",
      },
      {
        kind: "p",
        text: "And when a bad review arrives, answer it. The reply matters more than the review itself, because every client who comes after reads it. A calm, kind reply turns a complaint into proof that you care.",
      },
      { kind: "h2", text: "Step 6 — Add a booking button, so the booking happens on the spot" },
      {
        kind: "p",
        text: "Here is the part most salons miss. A client finds you on Maps, likes what she sees — and then has to leave Google, find your website, find your booking page, and start again. Most will not bother. The booking goes to the salon whose listing has a button.",
      },
      {
        kind: "p",
        text: "Google's Reserve with Google feature puts a Book button right on your listing, so clients can pick a service and a time without leaving Google. It connects to the booking software you already use, and the appointment lands straight in your calendar.",
      },
      {
        kind: "p",
        text: "It matters more than most owners realise: more than half of salon appointments are now booked outside standard working hours, and nearly half are made within 24 hours of the visit (Professional Beauty, August 2026). Your clients book at 10 pm on a Sunday. Your listing must be ready to take that booking while you sleep.",
      },
      { kind: "h2", text: "Your website still matters — it backs up everything on Maps" },
      {
        kind: "p",
        text: "A strong profile wins the tap. Your website wins the booking.",
      },
      {
        kind: "p",
        text: "When a client does click through, she wants to see your full price list, your gallery, and your stylists — and book in seconds, on her phone. A slow or messy website sends her straight back to the map, to your competitor.",
      },
      {
        kind: "p",
        text: "Your website and your Google profile must also agree with each other: same name, same address, same phone number, same services. Google checks, and so do your clients.",
      },
      {
        kind: "p",
        text: "That is exactly what we build at CRAFTLOGIC — fast, beautiful salon websites with online booking built in, designed to turn a Google search into a confirmed appointment. See what a website like that looks like at https://craftlogic.live/.",
      },
      { kind: "h2", text: "Your salon's 7-day Maps checklist" },
      {
        kind: "p",
        text: "You do not need a marketing budget. You need one focused week.",
      },
      {
        kind: "list",
        items: [
          "Claim your Google Business Profile and verify it.",
          "Set the most specific primary category for your main service.",
          "List every service with a short description and a starting price.",
          "Upload ten real photos of your work and your salon.",
          "Check your hours — and update them before every holiday.",
          "Ask three happy clients for a review this week, right after their appointment.",
          "Add your booking link so clients can book without leaving Google.",
        ],
      },
      {
        kind: "callout",
        text: "Start with the profile, then the reviews, then the photos. That order — profile, reviews, photos — is the cheapest source of new salon clients there is, and the only one that works while you sleep.",
      },
      { kind: "h2", text: "Get found before your competitor does" },
      {
        kind: "p",
        text: "Every salon in your town can claim the same free listing. The ones who fill it in properly are the ones who stay fully booked.",
      },
      {
        kind: "p",
        text: "If you want a website that backs up your Google Maps listing — fast, beautiful, with online booking that works on a phone — we can show you exactly what it would look like for your salon first. We build a free homepage concept, so you can see it before you decide anything.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your salon. Your next fully booked week could start with one search.",
      },
    ],
  },
  {
    slug: "how-a-real-estate-agents-website-turns-searches-into-viewings",
    title: "How a Real Estate Agent's Website Turns Google Searches Into Viewings (And Wins More Listings)",
    description:
      "46% of buyers start their home search online. Learn what buyers search for and what your real estate website must show to turn clicks into viewings.",
    date: "November 8, 2026",
    published: "2026-11-08",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A buyer does not walk into your office first anymore. They open Google first.",
      },
      {
        kind: "p",
        text: "They type '3 bed house for sale near me' from their sofa, often late at night. If your website answers that search well, you get the viewing. If it does not, the buyer clicks the next agent — and you never even know they were looking.",
      },
      {
        kind: "p",
        text: "Your website is not a brochure. It is your hardest-working salesperson, and it works while you sleep.",
      },
      {
        kind: "image",
        src: "/blog-images/how-a-real-estate-agents-website-turns-searches-into-viewings.jpg",
        alt: "A real estate agent in a navy blazer showing listings on a tablet to a young couple outside a modern home",
      },
      { kind: "h2", text: "Buyers Start on Google, Not at Your Office" },
      {
        kind: "p",
        text: "The numbers are clear. According to the National Association of Realtors' 2025 Profile of Home Buyers and Sellers, 46% of buyers said their first step was looking online at homes for sale — more than contacting an agent (20%) or speaking to a lender (11%).",
      },
      {
        kind: "p",
        text: "And 52% of buyers found the home they eventually bought on the internet. In total, 97% of buyers used online search at some point, and the median buyer spent 10 weeks searching before purchasing.",
      },
      {
        kind: "p",
        text: "That is 10 weeks in which your website can meet them — or lose them.",
      },
      {
        kind: "callout",
        text: "A buyer spends a median of 10 weeks searching before they buy. Your website has 10 weeks to win them — a portal listing gives you seconds.",
      },
      { kind: "h2", text: "What Buyers Actually Look For First" },
      {
        kind: "p",
        text: "Buyers are not impressed by fancy animations. They want answers, fast.",
      },
      {
        kind: "p",
        text: "In NAR's 2025 Generational Trends research, buyers rated website features as 'very useful' in this order: photos (83%), detailed property information (79%), floor plans (57%), agent contact information (47%), and virtual tours (41%).",
      },
      {
        kind: "p",
        text: "That order is your build order. Real photos first. Honest details second. Floor plans third. Everything else comes after.",
      },
      {
        kind: "p",
        text: "A listing page that hides the price, shows three dark photos, and says 'call for details' sends the buyer back to Google — straight to your competitor.",
      },
      {
        kind: "callout",
        text: "Photos first, facts second, floor plans third. That is the order buyers rated them — build your listing pages in that order.",
      },
      { kind: "h2", text: "The Searches That Bring You Seller Leads" },
      {
        kind: "p",
        text: "Buyers are only half the story. The most valuable leads for an agent are sellers — and sellers start with a question too.",
      },
      {
        kind: "p",
        text: "Google Keyword Planner data (September 2025 to August 2026) shows 'real estate agent near me' gets about 40,500 searches a month in the US. 'Home value estimator' gets about 33,100. 'How much is my home worth' gets about 8,100 — and other keyword tools put that number far higher.",
      },
      {
        kind: "p",
        text: "Every one of those searches is a homeowner wondering about their property's value. Most are not ready to list today — but they will remember the agent whose website gave them a straight answer.",
      },
      {
        kind: "p",
        text: "A simple 'What's my home worth?' page on your own website — a short form, an honest estimate, a named agent who replies — captures that curiosity and turns it into a lead.",
      },
      {
        kind: "callout",
        text: "72% of sellers interview only one agent before listing. If your website is the one they find first, it is usually the one they pick.",
      },
      { kind: "h2", text: "Your Website Must Work on a Phone" },
      {
        kind: "p",
        text: "Around 70% of real estate searches happen on a mobile phone. That means most buyers will meet your website on a small screen, on a slow connection, while standing in a street outside a house they just saw.",
      },
      {
        kind: "p",
        text: "If your listings take five seconds to load, if the photos are tiny, if the 'book a viewing' button is hidden at the bottom of the page — that buyer is gone.",
      },
      {
        kind: "callout",
        text: "70% of real estate searches happen on a phone. If your website is hard to use on mobile, most of your buyers never see it properly.",
      },
      { kind: "h2", text: "The 5 Things Every Listing Page Needs" },
      {
        kind: "p",
        text: "Every property on your website should answer the same five questions before the buyer has to ask:",
      },
      {
        kind: "list",
        items: [
          "The real price — never 'POA' if you can avoid it. Buyers skip listings without a price.",
          "10–20 real photos — bright, honest, in order: outside, living room, kitchen, bedrooms, bathroom, garden.",
          "The floor plan and size — buyers think in rooms and square metres, not in adjectives.",
          "The area, on a map — schools, transport, parks and shops near the property sell the location.",
          "One clear next step — a 'Book a viewing' button and a short form on the same page, not a phone number buried in the footer.",
        ],
      },
      { kind: "h2", text: "Why Portals Alone Are Not Enough" },
      {
        kind: "p",
        text: "Portals are useful, but they are rented ground, not your own.",
      },
      {
        kind: "p",
        text: "On a portal, your listing sits next to ten other agents' listings. The buyer compares you on price alone and forgets your name in a minute. Portal leads convert at around 0.4% — roughly 4 enquiries in every 1,000 views turn into a client.",
      },
      {
        kind: "p",
        text: "Your own website changes that maths. There, the buyer sees only you: your listings, your area guides, your reviews, your face. They learn your name before they ever call.",
      },
      {
        kind: "callout",
        text: "Portal leads convert at around 0.4%. Your own website keeps the buyer with you — and keeps the lead yours.",
      },
      { kind: "h2", text: "How to Turn a Search Into a Viewing" },
      {
        kind: "p",
        text: "A website does not sell houses. It starts conversations. The viewing is where the sale happens — so every page should make the next step easy:",
      },
      {
        kind: "list",
        items: [
          "A 'Book a viewing' button on every listing, not just the contact page.",
          "A short form — name, phone, preferred time. Nothing more. Long forms scare buyers away.",
          "A fast reply. When someone books a viewing at 9pm, a reply by 9am the next morning beats a reply two days later every time.",
        ],
      },
      { kind: "h2", text: "Your Website Should Be Your Best Agent" },
      {
        kind: "p",
        text: "The buyers are already searching. The sellers are already wondering what their home is worth. The only question is whether they find you — or the agent down the road.",
      },
      {
        kind: "p",
        text: "A fast, honest, mobile-friendly website with real photos, real prices, floor plans, a valuation page and a one-tap way to book a viewing turns Google searches into viewings. And viewings turn into listings, sales, and referrals.",
      },
      {
        kind: "p",
        text: "Want to see what your website could look like? CRAFTLOGIC builds a free homepage concept for real estate agents — your listings, your area, your style — so you can see the difference before you decide anything. Get in touch through the contact page (https://craftlogic.live/#contact) and tell us about your agency.",
      },
    ],
  },
  {
    slug: "how-clients-find-a-lawyer-online-in-2026",
    title: "How Clients Find a Lawyer Online in 2026 (And What Your Law Firm Website Must Do)",
    description:
      "Most clients Google a lawyer before they call. Learn how clients find a lawyer online in 2026 — and what your law firm website must do to win them.",
    date: "November 9, 2026",
    published: "2026-11-09",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Nobody walks into a law firm off the street anymore. They open Google first.",
      },
      {
        kind: "p",
        text: "A person with an injury claim, a visa problem, or a family matter types their problem into a search box, and the firms they find there are the firms they call. If your website answers their question clearly, you get the call. If it does not, they call the firm listed right below you.",
      },
      {
        kind: "p",
        text: "Your website is not a brochure. It is the first meeting with a client who has never met you.",
      },
      {
        kind: "image",
        src: "/blog-images/how-clients-find-a-lawyer-online-in-2026.jpg",
        alt: "A professional lawyer in a navy suit talking with a client over a laptop in a bright modern office",
      },
      { kind: "h2", text: "Clients Research First — They Google Before They Call" },
      {
        kind: "p",
        text: "Martindale-Avvo's State of the Legal Consumer report for 2026 found that 92.4% of legal consumers research their issue online before contacting an attorney.",
      },
      {
        kind: "p",
        text: "A Scorpion survey of 3,000 consumers (October 2025) found that 74% research a firm online even after a personal recommendation.",
      },
      {
        kind: "p",
        text: "The ABA Journal found that 38% of consumers turn to the internet first when searching for a lawyer, ahead of asking family and friends (29%) — and 97% of those who looked online used a search engine (FindLaw).",
      },
      {
        kind: "p",
        text: "The first question is not 'does my firm have a website?' It is 'does my website answer the question a worried person just typed?'",
      },
      {
        kind: "callout",
        text: "92.4% of legal consumers research first. Your website is where that research happens — or where it ends.",
      },
      { kind: "h2", text: "Reviews Decide Before You Do" },
      {
        kind: "p",
        text: "Hiring a lawyer is a high-trust decision, so clients read what other people said.",
      },
      {
        kind: "p",
        text: "In that survey, 57% of clients called online reviews their top deciding factor, and more than half will not hire a firm rated under four stars.",
      },
      {
        kind: "p",
        text: "UK research agrees: GrowWithQS found 63% of clients found their solicitor online, nearly a third reviewed three or more firms, and 70% contacted more than one firm before engaging.",
      },
      {
        kind: "p",
        text: "Your reviews are not decoration. They are the comparison a client makes before they ever speak to you.",
      },
      {
        kind: "callout",
        text: "57% of clients say reviews decide for them, and most will not hire a firm under four stars. Ask for a review on the day the case closes.",
      },
      { kind: "h2", text: "Speed of Reply Wins the Client" },
      {
        kind: "p",
        text: "A person who contacts a lawyer is usually in a hurry and messages two or three firms at once.",
      },
      {
        kind: "p",
        text: "Scorpion found 72% of clients will not wait more than 24 hours for a callback, and Clio found nearly 8 in 10 expect a reply within a day.",
      },
      {
        kind: "p",
        text: "But most firms are slow: only 25% respond to online leads in under five minutes (Hennessey Digital), and clients reach someone by phone at only 52% of firms (Clio).",
      },
      {
        kind: "p",
        text: "Harvard Business Review found that contacting a lead within five minutes makes a firm roughly 21 times more likely to qualify it than waiting 30 minutes.",
      },
      {
        kind: "p",
        text: "A short intake form — name, phone, what happened — plus a reply promise turns a searcher into a client while the next firm checks its voicemail.",
      },
      {
        kind: "callout",
        text: "72% of clients will not wait 24 hours for a callback. A reply within 5 minutes makes you about 21 times more likely to win them.",
      },
      { kind: "h2", text: "AI Search Is Now Part of the Hunt" },
      {
        kind: "p",
        text: "In 2026, clients do not only use Google. They ask AI tools too.",
      },
      {
        kind: "p",
        text: "iLawyer Marketing found 28.1% of people looking for a lawyer used ChatGPT in 2025 — triple its 9% share in 2023. BrightLocal found 45% of consumers used AI to find a local business in the past year, up from just 6% a year earlier.",
      },
      {
        kind: "p",
        text: "The good news: 94% of ChatGPT users still cross-check with Google, and AI answers by reading real pages — plain practice-area pages get quoted.",
      },
      {
        kind: "p",
        text: "A Whitespark study found AI Overviews now appear on 68% of local business searches — and the firms named there are the ones with clear pages saying who they are, what they do, and where they work.",
      },
      {
        kind: "callout",
        text: "28% of people looking for a lawyer now use ChatGPT too — but 94% of them still check Google. A clear website wins in both places.",
      },
      { kind: "h2", text: "What Your Website Must Show" },
      {
        kind: "p",
        text: "A client visiting your website wants four answers, fast — or they leave.",
      },
      {
        kind: "list",
        items: [
          "What you actually do. One page per practice area — injury, immigration, family, property — in plain words.",
          "What it costs. Only 38% of consumers saw price information before instructing a solicitor, and 55% now compare prices before choosing (Legal Services Consumer Panel). Even a 'free first consultation' and a clear fee range builds more trust than silence.",
          "How the process works. Only 30% of shoppers could easily understand how to hire a firm from its website (Clio). Three simple steps — call, consultation, next steps — remove that fear.",
          "Proof you are real. Real reviews, real results where the rules allow, and photos of the actual lawyers — not stock images. A client hires a person, not a logo.",
        ],
      },
      { kind: "h2", text: "The 5 Things Every Law Firm Website Needs" },
      {
        kind: "p",
        text: "Every page on your website should pass the same five tests before it goes live:",
      },
      {
        kind: "list",
        items: [
          "A plain first paragraph — who you are, what you do, where you work. Google and AI tools quote this.",
          "A short contact form on every page — name, phone, and the problem in their own words.",
          "A fast reply promise — 'We reply within one working day' — kept, every time.",
          "Fresh reviews — recent ones matter more than old ones. Ask every week.",
          "A mobile-friendly design — most clients search on a phone, in a stressful moment. If your form is hard to use on a small screen, they will not try twice.",
        ],
      },
      { kind: "h2", text: "Your Website Should Answer, Not Just Exist" },
      {
        kind: "p",
        text: "Most law firm websites fail quietly: they list services, look professional, and answer nothing.",
      },
      {
        kind: "p",
        text: "The client who just searched 'can I claim after a car accident' does not want your firm's history. They want to know: do I have a case, what does it cost, what happens next?",
      },
      {
        kind: "p",
        text: "A website that answers those three questions turns a stranger into a consultation. One that hides behind 'contact us for details' turns them into your competitor's client.",
      },
      {
        kind: "callout",
        text: "Only 30% of people could easily understand how to hire a firm from its website. Make your process simple enough to grasp in one minute.",
      },
      { kind: "h2", text: "The Client Is Already Searching" },
      {
        kind: "p",
        text: "The client is already online — they have researched their problem, read your reviews, and compared you with two other firms. The only question is whether your website answers them — quickly, honestly, and in words they understand.",
      },
      {
        kind: "p",
        text: "A fast, clear website with real practice-area pages, honest fees, a simple three-step process, fresh reviews, and a short form that gets a quick reply turns Google searches into consultations. And consultations turn into clients.",
      },
      {
        kind: "p",
        text: "Want to see what your website could look like? CRAFTLOGIC builds a free homepage concept for law firms — your practice areas, your city, your style. Get in touch through the contact page (https://craftlogic.live/#contact) and tell us about your firm.",
      },
    ],
  },
  {
    slug: "how-clients-find-an-interior-designer-online-in-2026",
    title: "How Clients Find an Interior Designer Online in 2026 (And What Your Studio Website Must Show)",
    description:
      "Most clients Google an interior designer before they call. Learn how clients find one online in 2026 — and what your studio website must show to win them.",
    date: "November 9, 2026",
    published: "2026-11-09",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A homeowner finishes a long day, sits on the sofa, and opens their phone.",
      },
      {
        kind: "p",
        text: "They type 'interior designer near me' — or they open Instagram, save three beautiful living rooms, and then Google the studio behind one of them.",
      },
      {
        kind: "p",
        text: "That is how most interior design clients start in 2026. Not with a phone book. Not with a walk-in. With a search.",
      },
      {
        kind: "p",
        text: "If your studio does not show up in that moment — or shows up looking unfinished — the client moves on to the next name. They never call to tell you why.",
      },
      {
        kind: "image",
        src: "/blog-images/how-clients-find-an-interior-designer-online-in-2026.jpg",
        alt: "An interior designer showing a client a room design on a laptop, with fabric swatches and a floor plan on the table",
      },
      { kind: "h2", text: "1. The search starts with a picture, not a phone call" },
      {
        kind: "p",
        text: "For most design businesses, discovery is visual first.",
      },
      {
        kind: "p",
        text: "A client sees a kitchen on Instagram, a villa on Pinterest, or a friend's renovated living room. The picture creates the interest. Then Google does the checking.",
      },
      {
        kind: "p",
        text: "That means your website has two jobs. First, it must confirm that the beautiful work they saw was not a one-off. Second, it must make the next step easy.",
      },
      {
        kind: "callout",
        text: "Add every finished project to your website the same week it goes on Instagram — so the people checking you find your newest work, not your oldest.",
      },
      { kind: "h2", text: "2. 'Interior designer near me' is the search that matters most" },
      {
        kind: "p",
        text: "Over 1 million searches for interior designers happen in the United States every month. The single phrase 'interior designer near me' alone draws roughly 165,000 searches a month worldwide.",
      },
      {
        kind: "p",
        text: "And these are not casual browsers. Someone typing that phrase is ready to hire — they are comparing two or three nearby studios and will call the one that looks most trustworthy.",
      },
      {
        kind: "p",
        text: "Google shows the map first for these searches. A complete Google Business Profile — real project photos, recent reviews, clear services, correct hours — is what earns the call.",
      },
      {
        kind: "p",
        text: "But the profile alone is not enough. When a client clicks through to your website and finds a slow page or a broken gallery, the trust built by the profile disappears in seconds.",
      },
      {
        kind: "callout",
        text: "Your Google Business Profile gets the click. Your website closes the call. Both must be complete — one without the other loses the client.",
      },
      { kind: "h2", text: "3. Clients read your website like a job interview" },
      {
        kind: "p",
        text: "Before any discovery call, a serious client reads your website the way an employer reads a CV.",
      },
      {
        kind: "p",
        text: "They are looking for answers to questions they may never ask out loud:",
      },
      {
        kind: "list",
        items: [
          "Have you done a project like mine — a kitchen, a villa, an office?",
          "What does it cost, at least roughly?",
          "How does the process work, and how long does it take?",
          "Can I trust you with my home and my budget?",
        ],
      },
      {
        kind: "p",
        text: "Designers who book consistently in 2026 have websites that answer these questions before the first call. A beautiful portfolio gets the client in the door. Clear messaging closes the loop.",
      },
      { kind: "h2", text: "4. One page per service beats one long homepage" },
      {
        kind: "p",
        text: "A client searching for 'kitchen interior design' does not want your general homepage. They want a page about kitchens — with kitchen photos, kitchen pricing guidance, and kitchen projects.",
      },
      {
        kind: "p",
        text: "The same is true for villa design, office fit-outs, and e-design. Each service deserves its own page, written in the words clients actually type into Google.",
      },
      {
        kind: "p",
        text: "This is also how a small studio beats a big one. A large firm ranks for 'interior design.' A focused studio can rank for 'modern villa interior design in Dubai' — searches with fewer competitors and far more serious buyers.",
      },
      {
        kind: "callout",
        text: "Build one clear page for each service you offer. A client who lands on the exact page they searched for is far more likely to enquire than one who lands on a generic homepage.",
      },
      { kind: "h2", text: "5. Reviews and real photos are your strongest sales tool" },
      {
        kind: "p",
        text: "Nobody hires a designer they have never met without proof.",
      },
      {
        kind: "p",
        text: "Reviews are that proof. Ask for a review right after a project finishes — or right after a happy site visit — while the client is still excited. Give them the direct link so it takes ten seconds, and reply to every review you receive.",
      },
      {
        kind: "p",
        text: "Real photos matter just as much. Stock photos of rooms you did not design will be spotted, and they destroy trust faster than no photos at all.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished. A fresh, specific review ('She redesigned our kitchen in six weeks') is worth ten vague ones.",
      },
      { kind: "h2", text: "6. Speed and mobile decide whether they stay" },
      {
        kind: "p",
        text: "Around 70% of design-related searches now happen on a phone. A client will open your site while standing in the very room they want redesigned.",
      },
      {
        kind: "p",
        text: "If the page takes more than a few seconds to load, or the gallery is hard to swipe on a small screen, they close it. They do not wait, and they do not come back later.",
      },
      { kind: "h2", text: "7. What your studio website must show — the checklist" },
      {
        kind: "p",
        text: "If you take one thing from this post, take this list:",
      },
      {
        kind: "list",
        items: [
          "Real projects, updated often — your newest work first, with the project type and location named.",
          "A page for each service — residential, kitchen and bath, commercial, e-design.",
          "A clear process — consultation, concept, design, delivery — in plain words.",
          "Honest pricing guidance — even a range builds more trust than silence.",
          "Reviews with real names — fresh, specific, and replied to.",
          "A simple next step — a 'Book a free discovery call' button on every page.",
          "A fast, mobile-first site — because the client is on their phone, in the room, right now.",
        ],
      },
      {
        kind: "callout",
        text: "Your website is not a portfolio. It is a sales system — the one that works while you are on site with another client.",
      },
      { kind: "h2", text: "The bottom line" },
      {
        kind: "p",
        text: "In 2026, clients find an interior designer the same way they find everything else: a picture catches their eye, a search checks the studio, and a website decides the call.",
      },
      {
        kind: "p",
        text: "Instagram brings the discovery. Google brings the intent. But it is your website — fast, honest, full of real work — that turns a searcher into a booked consultation.",
      },
      {
        kind: "p",
        text: "If your studio's website still shows old photos, hides its prices, and has no clear way to book a call, you are not losing to better designers. You are losing to designers whose websites answer first.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build fast, beautiful websites for design studios — sites that show your real work and turn searches into booked calls.",
      },
      {
        kind: "p",
        text: "Want to see what yours could look like? We will design a free homepage concept for your studio — no cost, no obligation. Just tell us about your work, and we will show you the first page. Visit our contact page (https://craftlogic.live/#contact) to start.",
      },
    ],
  },
  {
    slug: "how-homeowners-find-a-contractor-online-in-2026",
    title: "How Homeowners Find a Contractor Online in 2026 (And What Your Website Must Do to Get the Call)",
    description:
      "84% of homeowners Google a contractor before hiring. Learn how homeowners find one online in 2026 — and what your website must show to win the call.",
    date: "November 10, 2026",
    published: "2026-11-10",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A pipe bursts on a Sunday night. A roof starts leaking after a storm. A kitchen finally needs the renovation it has waited five years for.",
      },
      {
        kind: "p",
        text: "In every one of these moments, the homeowner does the same thing first. They pick up their phone and search.",
      },
      {
        kind: "p",
        text: "They do not call a friend first. They do not drive around looking at vans. They Google it.",
      },
      {
        kind: "p",
        text: "And the contractor who wins that job is usually the one whose website answers first, looks trustworthy, and makes calling easy.",
      },
      {
        kind: "p",
        text: "This is how homeowners actually find a contractor in 2026 — and what your website must do to get the call.",
      },
      {
        kind: "image",
        src: "/blog-images/how-homeowners-find-a-contractor-online-in-2026.jpg",
        alt: "A smiling homeowner with a phone, a contractor reviewing plans in a renovated kitchen",
      },
      { kind: "h2", text: "It Starts With a Problem, Not Your Name" },
      {
        kind: "p",
        text: "Most homeowners do not search for a company name. They search for the job.",
      },
      {
        kind: "p",
        text: "'Plumber near me.' 'Roof repair cost.' 'Kitchen renovation contractor.'",
      },
      {
        kind: "p",
        text: "In fact, 89% of homeowners search online before they hire a contractor at all (NKBA Consumer Survey, 2025). And most of them have no company in mind when they start — research on plumber searches found 76% of searchers had no brand preference.",
      },
      {
        kind: "p",
        text: "That is good news. It means the job is winnable by any contractor who shows up well.",
      },
      {
        kind: "p",
        text: "It is also a warning. If your business does not appear when the problem is searched, you were never in the running.",
      },
      {
        kind: "callout",
        text: "Homeowners search the job, not your name. If your website only says your company name and nothing about the work, Google has nothing to match you with.",
      },
      { kind: "h2", text: "Google Decides in Seconds" },
      {
        kind: "p",
        text: "84% of homeowners use Google before choosing a contractor (BrightLocal, 2026).",
      },
      {
        kind: "p",
        text: "And they decide fast. 75% pick a business in under 30 minutes. 28% decide in under 5 minutes.",
      },
      {
        kind: "p",
        text: "What do they see in those first seconds? Usually the map pack — the three businesses Google shows with a map at the top. 42% of local searchers click a map pack result.",
      },
      {
        kind: "p",
        text: "So the first battle is not your website. It is your Google Business Profile: correct name, correct service area, real photos, real reviews, and up-to-date hours.",
      },
      {
        kind: "callout",
        text: "A complete Google Business Profile makes customers 2.7x more likely to consider you reputable (Google). It costs nothing. Fill in every field.",
      },
      { kind: "h2", text: "The Phone Is the Showroom" },
      {
        kind: "p",
        text: "73% of contractor searches include 'near me' — and 70% of home service enquiries start on a mobile phone.",
      },
      {
        kind: "p",
        text: "That means your website is almost always seen first on a small screen, often by someone standing in a leaking kitchen.",
      },
      {
        kind: "p",
        text: "If the site is slow, the back button is one tap away. If the phone number is hidden, the homeowner calls the next result instead.",
      },
      {
        kind: "p",
        text: "Your mobile site needs three things above everything else: it must load fast, it must show real photos of real work, and the call button must be visible without scrolling.",
      },
      {
        kind: "callout",
        text: "Test your own site on your phone right now. If you cannot find your number and your best photo in five seconds, neither can a homeowner.",
      },
      { kind: "h2", text: "Reviews Are the New References" },
      {
        kind: "p",
        text: "Word of mouth used to be a neighbour recommending you over the fence. Today it is a review on Google.",
      },
      {
        kind: "p",
        text: "71% of consumers read Google reviews when choosing a local business (BrightLocal, 2026). And 92% of the top-ranked contractors hold a 4.0-star rating or higher.",
      },
      {
        kind: "p",
        text: "A contractor with 40 honest reviews beats a contractor with 3 perfect ones. Homeowners trust volume and recent reviews more than a flawless score.",
      },
      {
        kind: "p",
        text: "The best time to ask for a review is the day the job is finished, while the customer is still happy.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished. A short message with a direct link gets far more reviews than a request sent a month later.",
      },
      { kind: "h2", text: "AI Is Now Recommending Contractors" },
      {
        kind: "p",
        text: "Something new changed in 2026. Homeowners are no longer only searching — they are asking.",
      },
      {
        kind: "p",
        text: "45% of consumers now use AI tools like ChatGPT to find a local service, up from just 6% a year ago (BrightLocal, 2026). They type a full sentence: 'Find me a reliable roofer in Austin for a 1,500 sq ft roof.'",
      },
      {
        kind: "p",
        text: "But 78% of local service businesses are invisible to these AI answers (Footbridge Media, June 2026). The AI can only recommend a business it can describe — from your website, your reviews, and your listings.",
      },
      {
        kind: "p",
        text: "A website that says, in plain sentences, who you are, where you work, and what you do is the same website AI tools can quote. A website full of vague slogans is invisible to them.",
      },
      {
        kind: "callout",
        text: "Write one clear sentence on your homepage: your trade, your city or region, and your starting price or free quote. AI tools quote the clearest statement they can find.",
      },
      { kind: "h2", text: "The Website That Wins the Call" },
      {
        kind: "p",
        text: "Once a homeowner lands on your site, they are checking four things:",
      },
      {
        kind: "list",
        items: [
          "Can this company do my job? A clear services page, written in the words customers actually use — 'roof replacement', not 'roofing solutions'.",
          "Have they done it before? Real photos of finished work, with the town or suburb named. Stock photos tell a homeowner nothing.",
          "What will it cost? You do not need fixed prices. A simple range, or a 'free quote' form that takes 30 seconds, removes the biggest fear.",
          "Can I reach them now? A phone number at the top of every page, a quote form, and a reply fast. 41% of weekend home service calls go unanswered — every missed call is a job for a competitor.",
        ],
      },
      {
        kind: "callout",
        text: "Four things every contractor website needs on the homepage: your trade and town, real photos of finished work, a free quote button, and a phone number you actually answer.",
      },
      { kind: "h2", text: "Your Website Works While You Are on the Tools" },
      {
        kind: "p",
        text: "A contractor's best hours are spent on site, not on the phone. That is exactly why the website matters.",
      },
      {
        kind: "p",
        text: "It answers the same questions all day: what you do, where you work, what it costs, and how to book you. It collects quote requests at 10pm. It shows your best work to a homeowner who has never met you.",
      },
      {
        kind: "p",
        text: "The contractors winning the most work in 2026 are not the ones with the biggest ads. They are the ones whose website is fast, clear, and easy to contact — and whose reviews prove the work is real.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build exactly that kind of website for trade and service businesses: fast, mobile-first, and designed to turn a Google search into a phone call.",
      },
      { kind: "h2", text: "Get a Free Homepage Concept for Your Business" },
      {
        kind: "p",
        text: "Not sure what your website should look like? We will design a free homepage concept for your business — no payment, no obligation. If you like it, we build the full site around it.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your trade and your town. We will show you what your business could look like online — before you spend anything.",
      },
    ],
  },
  {
    slug: "why-customers-pick-the-local-business-whose-website-answers-first",
    title: "Why Customers Pick the Local Business Whose Website Answers First",
    description:
      "98% of customers search online before choosing a local business. Learn the 5 things your website must answer in seconds — or lose them.",
    date: "November 11, 2026",
    published: "2026-11-11",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A customer needs a plumber. A salon appointment. A cleaner for Saturday morning.",
      },
      {
        kind: "p",
        text: "They do not ask a neighbour first. They pick up their phone and search.",
      },
      {
        kind: "p",
        text: "And here is the part most local businesses miss: the customer has almost decided before they ever speak to anyone. They picked the business whose website answered first.",
      },
      {
        kind: "p",
        text: "Not the cheapest. Not the closest. The one whose website answered their question in seconds.",
      },
      {
        kind: "image",
        src: "/blog-images/why-customers-pick-the-local-business-whose-website-answers-first.jpg",
        alt: "A customer on a phone outside a local business, smiling as they tap to call",
      },
      { kind: "h2", text: "The Customer Decides in Seconds, Not Days" },
      {
        kind: "p",
        text: "Look at how people actually behave. 98% of consumers search online for a nearby business before spending a single dollar (2025 study, cited by WiserReview). 46% of all Google searches carry local intent — nearly half of everything searched on Google is someone looking for something near them (Backlinko, December 2025).",
      },
      {
        kind: "p",
        text: "And they move fast. 76% of people who search 'near me' on their phone visit a business within 24 hours. 88% of smartphone local searchers visit or call a business within a week (Google).",
      },
      {
        kind: "p",
        text: "That means your website is not a brochure. It is the first conversation. If you answer quickly and clearly, they stay. If you make them hunt for the answer, they leave — and they never tell you why.",
      },
      {
        kind: "callout",
        text: "The customer does not compare ten websites. They compare two or three — and pick the one that answers first. Speed of answer beats size of business.",
      },
      { kind: "h2", text: "Check 1: Say What You Do — and Where — in the First Line" },
      {
        kind: "p",
        text: "The first line of your website should answer two questions at once: what do you do, and where do you do it?",
      },
      {
        kind: "p",
        text: '"Plumbing and heating in Manchester." "Hair salon in Leeds city centre." "House cleaning in Austin, Texas."',
      },
      {
        kind: "p",
        text: 'That is it. No clever slogan. No "Welcome to our website." No paragraph about your passion.',
      },
      {
        kind: "p",
        text: "Why does this matter so much? Because a customer searching 'plumber near me' is not browsing. They have a problem, right now, in their town. If your homepage does not say your service and your town in the first line, Google has nothing to match you with — and the customer has no reason to believe you can help them.",
      },
      {
        kind: "callout",
        text: "Service + town, in the first line, on the first screen. If a stranger cannot tell what you do and where in five seconds, your homepage is not working.",
      },
      { kind: "h2", text: "Check 2: The Call or Booking Button Must Be Visible — Without Scrolling" },
      {
        kind: "p",
        text: "Here is the moment most local websites lose the customer. The person is ready to call. They look for a button. They cannot find it. They scroll. They still cannot find it. They go back to Google and call the next business.",
      },
      {
        kind: "p",
        text: "61% of mobile searchers are more likely to contact a local business if it has a mobile-friendly website. And most of them will never scroll to find your number.",
      },
      {
        kind: "p",
        text: "Your phone number or booking button should be visible the instant the page opens on a phone — big, clear, and tappable with one thumb. Not hidden in a menu. Not buried at the bottom of the page.",
      },
      {
        kind: "callout",
        text: "If a customer has to scroll to find how to contact you, you have already lost some of them. The call button belongs on the first screen, on every page, on every phone.",
      },
      { kind: "h2", text: "Check 3: Real Reviews and Real Photos of Real Work" },
      {
        kind: "p",
        text: "Customers do not trust claims. They trust proof.",
      },
      {
        kind: "p",
        text: "97% of consumers read online reviews for local businesses before choosing one (BrightLocal). And 87% use Google to evaluate a local business before they ever visit or call (BrightLocal Local Consumer Review Survey, 2025).",
      },
      {
        kind: "p",
        text: 'So show them. Real reviews, with real names, on your website — not "great service!" with no name attached. Real photos of your real work: the bathroom you renovated, the haircut you finished, the kitchen you cleaned. Not stock photos. Customers can tell the difference in a second, and a stock photo tells them nothing about your work.',
      },
      {
        kind: "p",
        text: "A plumber with three honest reviews and photos of real jobs beats a plumber with a perfect-looking website and nothing real on it. Because the customer is not buying a website. They are buying trust.",
      },
      {
        kind: "callout",
        text: "Real reviews + real photos of real work. No stock photos, no fake testimonials. Proof is what turns a visitor into a caller.",
      },
      { kind: "h2", text: "Check 4: Your Website Must Load Fast on a Phone" },
      {
        kind: "p",
        text: "Most of your customers will visit on a phone. Often on a weak signal, in a hurry, with one thumb.",
      },
      {
        kind: "p",
        text: "If your website takes more than a few seconds to load, a large share of visitors leave before they see anything at all. They do not wait. They go back and tap the next result.",
      },
      {
        kind: "p",
        text: "This is not a technical detail. It is a customer-service detail. A slow website is the online version of a shop with a locked door — the customer knocked, nobody answered, so they went next door.",
      },
      {
        kind: "callout",
        text: "Test your website on your phone, on mobile data. If it takes more than a few seconds to load, fix the speed before you spend anything on ads.",
      },
      { kind: "h2", text: "Check 5: Answer the Visitor's Question on the First Screen" },
      {
        kind: "p",
        text: 'Every visitor arrives with one question in their head. "Can you fix this?" "Do you have a slot today?" "How much does it cost?" "Are you open now?"',
      },
      {
        kind: "p",
        text: "Your first screen should answer that question — or show them exactly where the answer is. A salon customer wants to know the price of a cut and whether there is a slot today. A cleaning customer wants to know the price and the next available day.",
      },
      {
        kind: "p",
        text: "You do not need to answer everything on the first screen. You need to answer the one question that matters most to that customer, and make the next step obvious: call, book, or message.",
      },
      {
        kind: "p",
        text: "That is what 'answering first' really means. Not having the most information. Having the right information, in the right place, before the customer has to ask.",
      },
      {
        kind: "callout",
        text: "One question, one answer, on the first screen. Everything else can wait for the second screen.",
      },
      { kind: "h2", text: "The 5-Check Test — Do It Tonight" },
      {
        kind: "p",
        text: "Here is a test you can do in five minutes, on your own phone:",
      },
      {
        kind: "list",
        items: [
          "First line: Does your homepage say your service and your town, in the first line?",
          "Call button: Can you see how to call or book without scrolling?",
          "Proof: Are there real reviews and real photos of your real work?",
          "Speed: Does the page load fast on mobile data?",
          "First-screen answer: Does the first screen answer the visitor's main question?",
        ],
      },
      {
        kind: "callout",
        text: "Five checks, five minutes, on your own phone. Fix the first 'no' you find — that is the customer you win back first.",
      },
      { kind: "h2", text: "What This Means for Your Business" },
      {
        kind: "p",
        text: "Customers do not pick the local business with the biggest advert or the flashiest website. They pick the one whose website answers first — clearly, quickly, and honestly.",
      },
      {
        kind: "p",
        text: "That is good news for a small business. You do not need the biggest budget. You need a website that says what you do, shows real proof, loads fast, and makes calling you the easiest thing on the page.",
      },
      {
        kind: "p",
        text: "And that is exactly what CRAFTLOGIC builds: fast, professional websites for local businesses — cleaners, plumbers, salons, and every business that wins customers one phone call at a time.",
      },
      {
        kind: "p",
        text: "Start with a free homepage concept. You see the real design for your business first — your service, your town, your call button, your proof, all on the first screen. Only when you like the design do we agree on an exact, all-inclusive quote. No hidden costs, no surprises, no pressure.",
      },
      {
        kind: "p",
        text: "Ready to be the business whose website answers first? Visit our contact page (https://craftlogic.live/#contact) to claim your free homepage concept.",
      },
    ],
  },
  {
    slug: "how-a-med-spa-website-brings-more-bookings",
    title: "How a Med Spa Website Brings More Bookings (Even While You're With Clients)",
    description:
      "A med spa website that books clients while you work: online booking, treatment pages, reviews and local SEO that turn Google searches into appointments.",
    date: "November 12, 2026",
    published: "2026-11-12",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Most med spa clients do not book the way they used to. They rarely call first. They search, they compare, and they decide — often late at night, from their phone, while your front desk is closed. If your website cannot take that booking in the moment, the client moves on to the next med spa in the results. A good med spa website works like your best receptionist: it answers questions, builds trust, and fills your calendar around the clock.",
      },
      {
        kind: "image",
        src: "/blog-images/how-a-med-spa-website-brings-more-bookings.jpg",
        alt: "A bright modern med spa lounge, a client booking her appointment on her phone",
      },
      { kind: "h2", text: "Why Most Med Spa Clients Decide Before They Ever Call" },
      {
        kind: "p",
        text: 'Think about how a client finds a med spa today. She searches "hydrafacial near me" or "Botox clinic in your city" and opens the top three results. Within seconds she judges each one: does it look professional, are prices visible, can she see real results, and can she book without calling? The spa that answers all four wins the appointment. The others never even get a phone call.',
      },
      {
        kind: "p",
        text: "Your website is the first consultation. Clients arrive with real worries: Will it hurt? How long does it take? How much does it cost? Is it safe? Every page should answer one of those worries clearly, before the client has to ask.",
      },
      { kind: "h2", text: "Online Booking: The Single Biggest Booking Lever" },
      {
        kind: "p",
        text: "If you change only one thing, make it this: let clients book online, in under two minutes, from their phone.",
      },
      {
        kind: "p",
        text: "Phone-only booking loses clients in three ways. Many people simply prefer not to call. Calls only work during opening hours, while searches happen at all hours. And every round of phone tag is a chance for the client to change her mind or book somewhere else.",
      },
      {
        kind: "p",
        text: 'A booking system fixes all three. The client picks a treatment, sees real availability, chooses a time, and gets an instant confirmation. Add automatic reminders and you also cut no-shows. Keep it simple: one clear "Book Now" button on every page, a short form, and a confirmation message that tells the client exactly what happens next.',
      },
      {
        kind: "callout",
        text: 'Let clients book online in under two minutes, from their phone — one clear "Book Now" button on every page.',
      },
      { kind: "h2", text: "Treatment Pages That Answer Questions and Calm Nerves" },
      {
        kind: "p",
        text: 'A single "Services" page listing twenty treatments with one line each does not sell treatments. Each popular treatment deserves its own page, written the way a client actually thinks: what it does, who it is for, what it feels like, how long results last, and what it costs (or a realistic starting price). Add a short FAQ for the questions staff hear every day — "Is there downtime?", "How many sessions will I need?"',
      },
      {
        kind: "p",
        text: 'These pages do two jobs at once. They reassure the client, and they bring you traffic from Google. When someone searches "how long does lip filler last" or "microneedling downtime", a page that answers that question honestly can rank, get found, and turn a searcher into a booking. This is how a small med spa competes with bigger clinics: by being the most helpful answer in its city.',
      },
      {
        kind: "callout",
        text: "One page per popular treatment — what it does, what it feels like, how long results last, and the starting price.",
      },
      { kind: "h2", text: "Before-and-After Proof That Builds Trust" },
      {
        kind: "p",
        text: "Med spa treatments are personal, and clients are cautious. They want proof that your work is real before they trust you with their face or skin. Before-and-after photos are the strongest proof you have — but only if they are presented honestly.",
      },
      {
        kind: "p",
        text: "Use real client photos (with permission), in similar lighting, with a short honest caption: the treatment, the number of sessions, and the time between photos. Add short written reviews next to them, with the client's first name and the treatment they had. A gallery of genuine results beats a homepage full of stock photos every time.",
      },
      {
        kind: "p",
        text: "Reviews also matter on Google itself. A happy client's review helps your ranking in local searches and reassures the next person reading it. Make it easy: after an appointment, send a short message with a direct link to your Google review page.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day of the appointment — a short message with a direct link to your Google review page.",
      },
      { kind: "h2", text: "Google and Local Search: How Clients Find You" },
      {
        kind: "p",
        text: 'Most med spa clients choose someone nearby, so local search is your most valuable marketing channel. Your Google Business Profile should match your website exactly: same name, address, phone number, hours and services. Mention your city naturally in your pages ("hydrafacial in your city"), because that is how local clients search. Answer every Google review politely — a thoughtful reply to a bad review often impresses future clients more than ten five-star reviews.',
      },
      {
        kind: "p",
        text: "Speed and mobile matter here too. More than half of your visitors arrive on a phone, and many leave if a page takes more than a couple of seconds to load. A fast, mobile-friendly site keeps those visitors; a slow one hands them to your competitor.",
      },
      { kind: "h2", text: "What to Put on Your Homepage First" },
      {
        kind: "p",
        text: 'A med spa homepage has one job: turn a curious visitor into a booked client. At the top, a clear headline saying what you do and where you are, plus a "Book Now" button. Below that, your most popular treatments with prices or starting prices. Then a few real results and reviews, a short "why choose us" section, and your location, hours and contact details at the bottom.',
      },
      {
        kind: "p",
        text: "Everything else — long philosophy paragraphs, a dozen sliders, pop-ups that block the screen — only gets in the way. Your clients are not browsing for fun. They are deciding. Make the decision easy.",
      },
      {
        kind: "callout",
        text: "Your homepage has one job — turn a curious visitor into a booked client.",
      },
      { kind: "h2", text: "A Website That Books While You Work" },
      {
        kind: "p",
        text: "A med spa website that brings more bookings is not magic. It is a clear homepage, one page per treatment, real photos and reviews, online booking that works on a phone, and local search done properly. Together, they turn your website into a member of your team — one that never takes a day off, never misses a call, and books clients while you are busy treating the ones already in your chair.",
      },
      {
        kind: "p",
        text: "If your current website is not doing that job, you do not have to guess what a better one would look like. CRAFTLOGIC offers a free homepage concept: we design a first look at your new homepage so you can see the difference before you commit.",
      },
      {
        kind: "p",
        text: "Ready to see the difference? Visit our contact page (https://craftlogic.live/#contact) and tell us about your med spa.",
      },
    ],
  },
  {
    slug: "what-to-put-on-a-restaurant-website",
    title: "What to Put on a Restaurant Website So Hungry Customers Book Instead of Leaving",
    description:
      "A restaurant website should show your menu, hours, location and booking button in seconds. Here is exactly what to put on it — and what to leave off.",
    date: "November 14, 2026",
    published: "2026-11-14",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      { kind: "h2", text: "The 10-Second Test" },
      {
        kind: "p",
        text: "Picture this. Someone is hungry, standing on the street, phone in hand. They search your restaurant's name and tap your website.",
      },
      {
        kind: "p",
        text: "You have about ten seconds. In those ten seconds, they want to know four things: what you serve, whether you are open, where you are, and how to book or order.",
      },
      {
        kind: "p",
        text: "If they cannot find those answers fast, they do not wait. They tap back and pick the next restaurant on the list.",
      },
      {
        kind: "image",
        src: "/blog-images/what-to-put-on-a-restaurant-website.jpg",
        alt: "A happy customer at a restaurant table checking the menu on a phone",
      },
      {
        kind: "p",
        text: "That is the whole job of a restaurant website: not to win a design award, but to turn a hungry searcher into a seated customer.",
      },
      { kind: "h2", text: "1. A Menu People Can Actually Read on a Phone" },
      {
        kind: "p",
        text: "Your menu is the most-visited page on a restaurant website — and the most commonly ruined one.",
      },
      {
        kind: "p",
        text: "Most visitors arrive on a phone. A scanned photo of a paper menu, or a PDF that needs pinching and zooming, is hard to read and easy to abandon. Worse, Google cannot read a photo of a menu either, so none of your dishes show up in search.",
      },
      {
        kind: "p",
        text: "Put your menu on the page as real text: dish names, short descriptions, and prices. Add dietary notes — vegetarian, halal, gluten-free — because that is exactly what people search for.",
      },
      {
        kind: "callout",
        text: "Make your menu real text on the page, not a photo or a PDF. Text loads fast, reads well on a phone, and lets Google find every dish you serve.",
      },
      { kind: "h2", text: "2. Hours, Location and Phone — Always Current" },
      {
        kind: "p",
        text: "After the menu, the next three things people look for are your opening hours, your address, and your phone number.",
      },
      {
        kind: "p",
        text: "Keep them at the top of the page, not buried in a tiny footer. And keep them current. Nothing loses trust faster than a guest arriving to locked doors because the hours on your website were from last year.",
      },
      {
        kind: "p",
        text: "A map link that opens directions in one tap is a small detail that fills tables. A tap-to-call phone number does the same for large groups and takeaway orders.",
      },
      {
        kind: "callout",
        text: "Check your hours, address and phone number on your website every month — and every time they change. One wrong detail can cost you a full table.",
      },
      { kind: "h2", text: "3. One Clear Button: Book a Table or Order Online" },
      {
        kind: "p",
        text: 'Every page on your website should have one obvious next step. For most restaurants, that is a "Book a Table" button or an "Order Online" button — whichever matters more to your business.',
      },
      {
        kind: "p",
        text: "You do not need to build your own ordering or booking system. Link to the tools your customers already trust: a booking link, or your delivery profile. The button is what matters, not the machinery behind it.",
      },
      { kind: "h2", text: "4. Real Photos of Your Food and Your Room" },
      {
        kind: "p",
        text: "People eat with their eyes first, and they decide with photos. Real photos of your actual dishes and your actual dining room tell a guest what kind of evening to expect before they commit.",
      },
      {
        kind: "p",
        text: "Stock photos do the opposite. Guests can tell, and a generic burger photo says nothing about your kitchen. Ten honest photos of your own food beat a hundred borrowed ones.",
      },
      {
        kind: "callout",
        text: "Use real photos of your own food and dining room — never stock photos. Guests trust what they can see, and they can spot a fake in a second.",
      },
      { kind: "h2", text: "5. Let Reviews and Google Work With Your Website" },
      {
        kind: "p",
        text: "Before choosing a restaurant, most people check reviews. Your website and your Google Business Profile should work as a team: a complete profile with correct hours, real photos, a link to your menu page and your booking link.",
      },
      {
        kind: "callout",
        text: 'Ask for the review on the day of the visit, while the meal is still fresh. A simple "enjoyed your meal? A quick Google review means a lot to us" is enough.',
      },
      { kind: "h2", text: "6. What to Leave Off Your Restaurant Website" },
      {
        kind: "p",
        text: "A good restaurant website is also about what you remove:",
      },
      {
        kind: "list",
        items: [
          "The long chef's story on the homepage: guests came for the menu, not a biography. Keep your story short and further down the page.",
          "Pop-ups that cover the screen: a guest who cannot see the menu will leave, not subscribe.",
          "A PDF-only menu: if the menu cannot be read as text, it cannot be found in search either.",
          "An auto-playing video or music: it slows the page and annoys people browsing in public.",
        ],
      },
      {
        kind: "p",
        text: "Simple wins. Fast wins. Clear wins.",
      },
      { kind: "h2", text: "Your Restaurant Website Checklist" },
      {
        kind: "p",
        text: "Before you publish or refresh your site, check these seven things:",
      },
      {
        kind: "list",
        items: [
          "Menu as readable text, with prices, on the page",
          "Opening hours, correct and easy to find",
          "Address with a one-tap directions link",
          "Tap-to-call phone number",
          "One clear Book or Order button",
          "Real photos of your food and dining room",
          "A fast page that loads in under a few seconds on a phone",
        ],
      },
      {
        kind: "p",
        text: "Get these right, and your website stops being a digital brochure and starts being your hardest-working member of staff — greeting every hungry searcher, answering their questions, and booking their table.",
      },
      {
        kind: "callout",
        text: "The test is simple: open your own website on your phone. If a stranger cannot find your menu, hours and booking button in ten seconds, fix that first.",
      },
      { kind: "h2", text: "Ready to Make Your Restaurant's Website Work Harder?" },
      {
        kind: "p",
        text: "A restaurant website should fill tables, not just look pretty. At CRAFTLOGIC (https://craftlogic.live/), we build fast, mobile-first websites for restaurants and small businesses — with a readable menu, clear booking and ordering buttons, and everything a hungry customer needs in seconds.",
      },
      {
        kind: "p",
        text: "Want to see what yours could look like first? We will design a free homepage concept for your restaurant — no cost, no obligation. If you love it, we build the full site. If not, you keep the idea.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your restaurant. Your next full house could start with one click.",
      },
    ],
  },
  {
    slug: "how-couples-find-a-wedding-planner-online",
    title: "How Couples Find a Wedding Planner Online in 2026 (And What Your Website Must Show to Get the Booking)",
    description:
      "Most couples Google a wedding planner before they book. Learn what they search for, and what your planning website must show to turn clicks into enquiries.",
    date: "November 15, 2026",
    published: "2026-11-15",
    readTime: "4 min read",
    author: "Muhammad Ismail",
    blocks: [
      { kind: "h2", text: "The 11pm Search" },
      {
        kind: "p",
        text: 'A couple gets engaged on a Saturday. By 11pm the same night, they are on the sofa with a phone, searching "wedding planner near me".',
      },
      {
        kind: "p",
        text: "They have never hired a planner before. They do not know what one costs, what one does, or how to tell a good one from a bad one. In the next few minutes, they will build a shortlist of two or three planners — and everyone else will never hear from them.",
      },
      {
        kind: "image",
        src: "/blog-images/how-couples-find-a-wedding-planner-online.jpg",
        alt: "A happy engaged couple at home in the evening, looking at wedding photos on a laptop together",
      },
      {
        kind: "p",
        text: "That shortlist is decided by what shows up on Google and what those websites show in the first ten seconds. Your Instagram can be beautiful, but it is rarely where the search starts. Your website is where the booking is won or lost.",
      },
      { kind: "h2", text: "1. Real Weddings Sell You — Show Them First" },
      {
        kind: "p",
        text: "Couples do not hire a planner because of a nice logo. They hire one because they can already picture their own wedding in the photos on your website.",
      },
      {
        kind: "p",
        text: "Your portfolio is your strongest page. Show real weddings you planned — the ceremony, the tables, the flowers, the happy couple — with a line or two about each one: where it was, how many guests, what made it special.",
      },
      {
        kind: "p",
        text: "One real wedding gallery beats ten paragraphs about your passion for weddings. Couples judge a planner on photos, and they decide fast.",
      },
      {
        kind: "callout",
        text: "Put real wedding photos on your homepage, not stock images. Couples can spot a borrowed photo in a second — and a borrowed photo tells them nothing about your work.",
      },
      { kind: "h2", text: "2. Say Clearly What You Do — and What It Costs" },
      {
        kind: "p",
        text: "Most planner websites hide their prices. Couples notice, and they leave.",
      },
      {
        kind: "p",
        text: "You do not need to publish a fixed price for every wedding. But you do need clear packages: full planning, partial planning, and day-of coordination, each with what is included. The Knot's 2026 Real Weddings Study puts the average cost of a wedding planner at $2,100 — couples are already looking that number up, so a website that says nothing about money looks like it is hiding something.",
      },
      {
        kind: "p",
        text: "Clear packages do two jobs at once. They help couples choose the right service, and they filter out enquiries that were never a fit — which saves you hours of calls that go nowhere.",
      },
      {
        kind: "callout",
        text: "List your packages with what each one includes. A couple who knows what they are buying is a couple who is ready to enquire.",
      },
      { kind: "h2", text: "3. Be on Google When They Search — the Map Pack Decides the Shortlist" },
      {
        kind: "p",
        text: 'When a couple searches "wedding planner near me" or "day-of coordinator [city]", Google shows a map with three businesses before any website. For most couples, those three names are the entire shortlist.',
      },
      {
        kind: "p",
        text: "To be one of them, you need two things working together: a complete Google Business Profile and a website behind it.",
      },
      {
        kind: "p",
        text: 'Your profile needs your real service area, photos from actual weddings, and fresh reviews. Your website needs a page for each service and each city you serve — "wedding planner in [your city]" is exactly what couples type.',
      },
      {
        kind: "p",
        text: "A fast site with real wedding galleries, clear package pages, and separate pages for each specialty and city will outrank a pretty one-page site every time.",
      },
      {
        kind: "callout",
        text: "Claim and complete your Google Business Profile, and link it to your website. If you are not in the map pack, most couples never see you at all.",
      },
      { kind: "h2", text: "4. Reviews From Real Couples — Ask While the Joy Is Fresh" },
      {
        kind: "p",
        text: "Engaged couples read planner reviews the way diners read restaurant reviews. A planner with twenty recent five-star reviews from real couples beats a planner with a beautiful feed and no reviews at all.",
      },
      {
        kind: "p",
        text: "Ask every couple for a review within two weeks of their wedding, while the gratitude is still fresh. A steady stream of recent reviews beats a handful of old ones — and every new review pushes you above planners who stopped asking.",
      },
      {
        kind: "p",
        text: "Put your best reviews on your website, with the couple's first names and the wedding date. Real names and real dates are what make a review believable.",
      },
      {
        kind: "callout",
        text: 'Ask for the review within two weeks of the wedding. A simple "we loved working with you — a quick Google review would mean the world" is enough.',
      },
      { kind: "h2", text: "5. One Clear Next Step: Enquire in Under a Minute" },
      {
        kind: "p",
        text: "A couple who likes your work should be able to reach you in under a minute. If your enquiry form asks for twenty details, or your contact page is hard to find, they will message the next planner on the list instead.",
      },
      {
        kind: "p",
        text: "Keep the first step small: name, wedding date, city, and a short message. That is all you need to start a conversation. The long questionnaire can come later, after they have heard back from you.",
      },
      {
        kind: "p",
        text: "Answer fast, too. Couples often enquire with two or three planners on the same evening. The planner who replies first — with a warm, personal message, not an automated wall of text — usually wins the call.",
      },
      {
        kind: "callout",
        text: "Keep your first enquiry form to four fields: name, wedding date, city, and message. Every extra field loses you enquiries.",
      },
      { kind: "h2", text: "6. What to Leave Off Your Wedding Planner Website" },
      {
        kind: "p",
        text: "A good planner website is also about what you remove:",
      },
      {
        kind: "list",
        items: [
          "A long story about yourself on the homepage: couples came for your weddings, not your biography. Keep your story short and further down the page.",
          "Only Instagram links and no real content: couples who find you on Google want answers on your website, not a detour to an app.",
          'Vague words instead of real details: "Bespoke celebrations" says nothing. Real photos, real packages and real prices say everything.',
          "A slow gallery that takes forever to load: couples browse on phones, often late at night. If your photos take ten seconds to appear, they are already looking at the next planner.",
        ],
      },
      {
        kind: "p",
        text: "Simple wins. Fast wins. Clear wins.",
      },
      { kind: "h2", text: "Your Wedding Planner Website Checklist" },
      {
        kind: "p",
        text: "Before you publish or refresh your site, check these seven things:",
      },
      {
        kind: "list",
        items: [
          "Real wedding photos on the homepage",
          "Clear packages: full, partial, and day-of",
          "A page for each service and each city you serve",
          "A complete Google Business Profile linked to your website",
          "Recent reviews from real couples, with names and dates",
          "A short enquiry form — four fields, one button",
          "A fast page that loads in seconds on a phone",
        ],
      },
      {
        kind: "p",
        text: "Get these right, and your website stops being a digital brochure and starts being your best salesperson — greeting every newly engaged couple at 11pm, showing them your weddings, and turning their search into an enquiry.",
      },
      {
        kind: "callout",
        text: "The test is simple: open your own website on your phone at night. If a stranger cannot see your real weddings, your packages, and your enquiry button in ten seconds, fix that first.",
      },
      { kind: "h2", text: "Ready to Make Your Wedding Planning Website Book More Weddings?" },
      {
        kind: "p",
        text: "A wedding planner's website should fill your calendar, not just look pretty. At CRAFTLOGIC (https://craftlogic.live/), we build fast, mobile-first websites for wedding planners and small businesses — with real wedding galleries, clear packages, and an enquiry form couples actually finish.",
      },
      {
        kind: "p",
        text: "Want to see what yours could look like first? We will design a free homepage concept for your planning business — no cost, no obligation. If you love it, we build the full site. If not, you keep the idea.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your weddings. Your next booking could start with one click.",
      },
    ],
  },
  {
    slug: "how-customers-find-a-pharmacy-online",
    title: "How Customers Find a Pharmacy Online in 2026 (And What Your Pharmacy Website Must Show to Win Them)",
    description:
      "Most customers Google a pharmacy before they visit. Learn what they search for, and what your pharmacy website must show to win them as regulars.",
    date: "November 16, 2026",
    published: "2026-11-16",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      { kind: "h2", text: "The 9pm Search" },
      {
        kind: "p",
        text: "It is 9pm. A parent's child has a fever, and the medicine cupboard is empty. Nobody asks a neighbour. They pick up their phone and search 'pharmacy near me open now'.",
      },
      {
        kind: "p",
        text: "In thirty seconds, they will pick one of the three pharmacies Google shows on a map — and drive straight there. The others will never know that customer existed.",
      },
      {
        kind: "p",
        text: "That is how people find a pharmacy in 2026 — through a phone, in a hurry, at night.",
      },
      {
        kind: "image",
        src: "/blog-images/how-customers-find-a-pharmacy-online.jpg",
        alt: "A friendly pharmacist at a bright modern pharmacy counter handing a paper medicine bag to a smiling customer",
      },
      {
        kind: "p",
        text: "Research shows 83% of patients look for a pharmacy near them using Google Maps. The search is urgent, the choice is fast, and the winner is the pharmacy that looks open, close, and trustworthy in the first few seconds. Your website — and your Google listing behind it — decide whether that customer is yours.",
      },
      { kind: "h2", text: "1. Be in the Map Pack — the Three Names That Get the Call" },
      {
        kind: "p",
        text: 'When someone searches "pharmacy near me", Google shows a map with three pharmacies before any website. For most people, those three names are the whole choice.',
      },
      {
        kind: "p",
        text: "To be one of them, you need two things working together: a complete Google Business Profile and a website behind it.",
      },
      {
        kind: "p",
        text: "Your profile needs the right category — \"Pharmacy\", not \"Store\" or \"Health\" — your real hours, services, real photos, and fresh reviews. Your website needs pages for your town and services, so Google sees a real pharmacy, not just a pin on a map.",
      },
      {
        kind: "callout",
        text: "Claim and complete your Google Business Profile, set the category to \"Pharmacy\", and link it to your website. If you are not in the map pack, most new customers never see you at all.",
      },
      { kind: "h2", text: "2. Show You Are Open Right Now — Hours Decide the Click" },
      {
        kind: "p",
        text: "Someone looking for a dentist compares options over days. Someone looking for a pharmacy at night has one urgent need and goes to the first result that looks open.",
      },
      {
        kind: "p",
        text: 'Search data shows "pharmacy near me" searches peak outside normal hours — between 8 and 11pm. If your listing says you close at 9pm but you are really open until 11pm, Google filters you out after 9pm — your most valuable hours.',
      },
      {
        kind: "p",
        text: "Put your real opening hours on your homepage, where nobody has to hunt for them. \"Open now until 11pm\" is worth more than any slogan.",
      },
      {
        kind: "callout",
        text: "Put your real opening hours on your homepage and keep them updated — including late-night and weekend hours. Wrong hours lose you the exact customers who need you most.",
      },
      { kind: "h2", text: "3. Let People Order and Refill Online — the Number One Reason They Visit" },
      {
        kind: "p",
        text: "The number one reason a patient visits a pharmacy website is to order or refill a medicine. If your website cannot do that, most visitors leave — and phone the chain that can.",
      },
      {
        kind: "p",
        text: "Keep it simple: the patient's name, the medicine, and pick-up or delivery. A prescription upload button helps too. The whole thing should take less than a minute.",
      },
      {
        kind: "p",
        text: "People who take regular medicine order every single month — win the first refill, and you may keep that patient for years.",
      },
      {
        kind: "callout",
        text: "Add a simple refill request — name, medicine, pick-up or delivery. If ordering takes more than a minute, patients call the chain instead.",
      },
      { kind: "h2", text: "4. Say Delivery Clearly — It Wins Patients Who Never Visit" },
      {
        kind: "p",
        text: 'More people now search for "medicine home delivery near me". For busy professionals, elderly patients, and people with long-term conditions, delivery matters more than distance.',
      },
      {
        kind: "p",
        text: 'If you deliver, say so on your homepage — not buried three clicks deep: which areas you cover, how fast it arrives, and what it costs. "Free delivery over $20, same day in [your town]" turns a searcher into a regular.',
      },
      {
        kind: "callout",
        text: "Show delivery on your homepage: the areas you cover, how fast, and what it costs. Delivery patients become regular patients.",
      },
      { kind: "h2", text: "5. Reviews Are the Tie-Breaker — Ask at the Counter" },
      {
        kind: "p",
        text: "When two pharmacies are equally close, the one with more and better reviews wins. Patients care most about two things: whether the medicine is in stock, and whether the pharmacist is helpful.",
      },
      {
        kind: "p",
        text: "A pharmacy has a huge advantage here: you serve dozens of customers every day, and each one is a chance to ask. A small card with a QR code at the counter is all it takes.",
      },
      {
        kind: "p",
        text: "Ask after a quick refill or a kind answer. A steady stream of recent reviews beats a handful of old ones.",
      },
      {
        kind: "callout",
        text: "Ask for a Google review at the counter — a small QR code card is enough. A pharmacy with 50 recent reviews beats a closer one with none.",
      },
      { kind: "h2", text: "6. List Your Services, Not Just Your Medicines" },
      {
        kind: "p",
        text: "Most pharmacy websites are just a name, an address, and a phone number. That is not enough anymore — people now search by service, not by shop.",
      },
      {
        kind: "p",
        text: 'They search for "flu jab near me", "travel vaccinations [town]", or "blood pressure check pharmacy". In the UK, Pharmacy First lets a pharmacist treat seven common conditions with no GP appointment — and patients search for exactly that.',
      },
      {
        kind: "p",
        text: "In 2026, AI search has made this even more important: when someone asks an AI assistant which pharmacy nearby is open late, it names only a few local pharmacies — the ones whose websites clearly explain their services, hours, and location.",
      },
      {
        kind: "p",
        text: "Give every service its own short page — flu jabs, blood pressure checks, travel vaccinations, health checks, delivery — with a few honest lines and real photos. That is how Google, and now AI search, finds you.",
      },
      {
        kind: "callout",
        text: "Give every service its own short page — flu jabs, blood pressure checks, travel vaccinations. That is how Google and AI search find you and recommend you.",
      },
      { kind: "h2", text: "7. What to Leave Off Your Pharmacy Website" },
      {
        kind: "p",
        text: "A good pharmacy website is also about what you remove:",
      },
      {
        kind: "list",
        items: [
          "A giant medicine catalogue with prices. Wrong prices destroy trust — show your services, not a price list.",
          "Stock photos of pills and boxes. Customers want to see your real shop and your real team, not a picture from the internet.",
          "Only a Facebook link and no real information. Patients who find you on Google want answers on your website, not a detour to an app.",
          "Your licence and registration hidden away. Show your registration number and pharmacist's name proudly — proof beats promises.",
          "A slow site. Most pharmacy searches happen on a phone, at night, in a hurry. If your page takes ten seconds, the customer is already calling the next pharmacy.",
        ],
      },
      {
        kind: "p",
        text: "Simple wins. Fast wins. Clear wins.",
      },
      { kind: "h2", text: "Your Pharmacy Website Checklist" },
      {
        kind: "p",
        text: "Before you publish or refresh your site, check these seven things:",
      },
      {
        kind: "list",
        items: [
          "A complete Google Business Profile, category \"Pharmacy\", linked to your website",
          "Real opening hours on the homepage — including late-night and weekend hours",
          "A simple refill request — name, medicine, pick-up or delivery",
          "Delivery shown clearly: areas, speed, and cost",
          "Recent Google reviews, asked for at the counter with a QR code",
          "A short page for every service: flu jabs, blood pressure checks, vaccinations",
          "A fast page that loads in seconds on a phone, with your phone number visible",
        ],
      },
      {
        kind: "p",
        text: "Get these right, and your website stops being a digital signboard and starts being your best member of staff — greeting every worried parent at 9pm and winning a customer who comes back every month.",
      },
      {
        kind: "callout",
        text: "The test is simple: open your own website on your phone at night. If a stranger cannot see your hours, your refill button, and your phone number in ten seconds, fix that first.",
      },
      { kind: "h2", text: "Ready to Make Your Pharmacy Website Bring More Customers?" },
      {
        kind: "p",
        text: "A pharmacy's website should bring in new customers, not just sit there. At CRAFTLOGIC (https://craftlogic.live/), we build fast, mobile-first websites for pharmacies — with online refills, delivery pages, and service pages that put you in the map pack.",
      },
      {
        kind: "p",
        text: "Want to see what yours could look like first? We will design a free homepage concept for your pharmacy — no cost, no obligation. If you love it, we build the full site. If not, you keep the idea.",
      },
      {
        kind: "p",
        text: "Visit our contact page (https://craftlogic.live/#contact) and tell us about your pharmacy. Your next regular customer could start with one click.",
      },
    ],
  },
  {
    slug: "website-vs-instagram-where-should-customers-find-you",
    title: "Website vs Instagram: Where Should Customers Find You in 2026?",
    description: "Website vs Instagram \u2014 which one brings you customers in 2026? See the real numbers, what each one does best, and how to use both together.",
    date: "November 17, 2026",
    published: "2026-11-17",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Every small business owner asks the same question in 2026: \"I already have Instagram \u2014 do I really need a website too?\"",
      },
      {
        kind: "p",
        text: "It is a fair question. Instagram is free, it is fast, and your customers are already there.",
      },
      {
        kind: "p",
        text: "But here is the short answer: Instagram and a website do two different jobs. One finds customers. The other turns them into bookings, calls, and sales.",
      },
      {
        kind: "p",
        text: "This post shows you the real numbers, what each one does best, and the simple way to use both together \u2014 without spending a fortune or managing two full-time jobs.",
      },
      {
        kind: "image",
        src: "/blog-images/website-vs-instagram-where-should-customers-find-you.jpg",
        alt: "A small business owner holds a phone showing Instagram in one hand and a laptop showing a business website in the other",
      },
      { kind: "h2", text: "What Customers Actually Do in 2026" },
      {
        kind: "p",
        text: "Before you choose a channel, look at how customers behave today.",
      },
      {
        kind: "p",
        text: "98% of consumers used the internet to find information about a local business in the past year (BrightLocal, Local Consumer Review Survey 2026). And that search almost always starts on Google \u2014 not on a social app.",
      },
      {
        kind: "p",
        text: "At the same time, Instagram is getting harder, not easier. Organic engagement for business accounts fell 28% year on year in 2026, and the average Facebook business page now reaches only about 1.25% of its followers.",
      },
      {
        kind: "p",
        text: "And there is a new player in the room: AI. In 2026, 45% of consumers now use ChatGPT or other AI tools for local recommendations \u2014 up from just 6% a year earlier. AI answers pull from websites, not from Instagram profiles.",
      },
      {
        kind: "callout",
        text: "98% of customers search online before choosing a local business \u2014 and that search starts on Google, not on Instagram.",
      },
      { kind: "h2", text: "What Instagram Does Best" },
      {
        kind: "p",
        text: "Instagram is not useless \u2014 far from it. It is simply good at a different job.",
      },
      {
        kind: "p",
        text: "It shows your work. A salon can post a fresh haircut. A restaurant can post tonight's special. A contractor can post a finished kitchen. Photos and short videos do this better than any website page.",
      },
      {
        kind: "p",
        text: "It keeps you in touch. Stories, replies, and comments keep past customers warm. A follower who sees you every week remembers you when they need you.",
      },
      {
        kind: "p",
        text: "It brings new eyes. Reels and shares put your business in front of people who never searched for you. That is discovery \u2014 and Instagram is built for it.",
      },
      {
        kind: "p",
        text: "But notice what Instagram does not do: it does not answer \"are you open now?\", it does not take a booking at 11pm, and it does not show up when someone Googles \"plumber near me\" at 9pm on a Tuesday.",
      },
      {
        kind: "callout",
        text: "Instagram is for discovery \u2014 showing your work and staying visible. It was never built to close the sale.",
      },
      { kind: "h2", text: "What a Website Does That Instagram Cannot" },
      {
        kind: "p",
        text: "A website is the one place online that is fully yours. Here is what it does that no social profile can.",
      },
      {
        kind: "p",
        text: "It gets found on Google: a website is what Google can index, rank, and show to someone typing \"dentist near me\" or \"wedding planner in Manchester\". An Instagram profile simply does not rank for those searches.",
      },
      {
        kind: "p",
        text: "It answers questions at any hour: your hours, prices, services, location, and a booking button \u2014 available at 2am, when you are asleep and Instagram is silent.",
      },
      {
        kind: "p",
        text: "It builds trust in seconds: real photos of real work, real reviews, a clear services page, and a proper contact page. A stranger decides in seconds whether you look like a real, reliable business.",
      },
      {
        kind: "p",
        text: "It shows up in AI answers: ChatGPT, Gemini, and Google's AI answers read web pages. A business with no website is invisible to the fastest-growing way people now search.",
      },
      {
        kind: "p",
        text: "You own it completely: no algorithm change, no policy update, no wrongful suspension can take your website away. On Instagram, your account \u2014 and every follower you built \u2014 sits on someone else's platform.",
      },
      {
        kind: "callout",
        text: "Your website is the only piece of digital real estate you actually own. Every other channel is rented space.",
      },
      { kind: "h2", text: "The Real Risk of Instagram-Only" },
      {
        kind: "p",
        text: "This is not a theory. It happens every week.",
      },
      {
        kind: "p",
        text: "On 11 December 2024, Facebook, Instagram, Threads, WhatsApp, and Messenger all went down at the same time for more than three hours. Businesses that only existed on those apps simply disappeared for an afternoon.",
      },
      {
        kind: "p",
        text: "Accounts get suspended by mistake too \u2014 sometimes over a false report, sometimes over an automated check. When that happens, years of followers and messages can vanish overnight, and getting the account back can take weeks.",
      },
      {
        kind: "p",
        text: "A website does not fix everything, but it means you always have a front door that works, on a domain you control, with your phone number and booking link on it.",
      },
      {
        kind: "callout",
        text: "If Instagram went down tomorrow, could your customers still find you, call you, or book you? If the answer is no, you need a website.",
      },
      { kind: "h2", text: "How to Use Both Together (The Simple Setup)" },
      {
        kind: "p",
        text: "You do not have to choose. The businesses that win in 2026 use both \u2014 with a clear job for each.",
      },
      {
        kind: "p",
        text: "Instagram brings attention. Post your work, your offers, and your story. Every post should point people somewhere: your website.",
      },
      {
        kind: "p",
        text: "Your website closes the deal. The link in your bio goes to your website, not to a link-in-bio page full of dead ends. On the website, the visitor finds your services, your prices, your reviews, and a booking or call button \u2014 in seconds.",
      },
      {
        kind: "p",
        text: "Google brings the ready buyers. People searching \"near me\" find your website and your Google Business Profile. They are not browsing \u2014 they are ready to book.",
      },
      {
        kind: "p",
        text: "Think of it as a funnel: Instagram at the top, Google in the middle, and your website at the bottom, turning interest into revenue.",
      },
      {
        kind: "callout",
        text: "Instagram brings attention. Google catches ready buyers. Your website turns both into bookings.",
      },
      { kind: "h2", text: "What Your Website Needs on Day One" },
      {
        kind: "p",
        text: "You do not need a 40-page website to start. Five things are enough:",
      },
      {
        kind: "list",
        items: [
          "Your service and your town, in the first line",
          "A call or booking button visible on a phone, without scrolling",
          "Real photos of real work, and real reviews from real customers",
          "Your hours, location, and prices \u2014 the three things everyone checks first",
          "A contact page that actually works, with a form or a number that gets answered",
        ],
      },
      {
        kind: "callout",
        text: "A simple five-page website that answers questions beats a busy Instagram page with no booking button.",
      },
      { kind: "h2", text: "So \u2014 Website or Instagram?" },
      {
        kind: "p",
        text: "So \u2014 website or Instagram? The honest answer in 2026 is both, but in the right order: your website is the foundation, and Instagram is the megaphone.",
      },
      {
        kind: "p",
        text: "Instagram can change its rules tomorrow. Google can change its results. But a website on your own domain, with your services, your reviews, and your booking button, keeps working for you 24 hours a day.",
      },
      {
        kind: "p",
        text: "Want to see what that looks like for your business? CRAFTLOGIC will design a free homepage concept for you first \u2014 so you can see the design before you decide anything. Once you approve it, you get an exact, all-inclusive price, with no hidden costs.",
      },
      {
        kind: "p",
        text: "See more about how we work at CRAFTLOGIC (https://craftlogic.live/) \u2014 or get in touch through our contact page (https://craftlogic.live/#contact).",
      },
    ],
  },
  {
    slug: "how-online-reviews-bring-you-more-customers",
    title: "How Online Reviews Bring You More Customers (And How to Get More of Them)",
    description: "97% of customers read reviews before choosing a local business. Learn how many you need, how to ask for them, and what Google forbids.",
    date: "November 22, 2026",
    published: "2026-11-22",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Before a customer ever calls you, visits you, or opens your website, they do one thing first: they read your reviews.",
      },
      {
        kind: "p",
        text: "It takes less than a minute. They type your business name into Google, glance at the stars, read two or three recent reviews \u2014 and decide.",
      },
      {
        kind: "p",
        text: "The good news: reviews are the one part of your online reputation you can grow yourself, starting this week, for free. Here is how many you need, how to ask for them, what Google forbids, and how to turn them into more bookings.",
      },
      {
        kind: "image",
        src: "/blog-images/how-online-reviews-bring-you-more-customers.jpg",
        alt: "A happy customer outside a small business, smiling while tapping five stars on her phone, the business owner smiling beside her",
      },
      { kind: "h2", text: "Why Reviews Decide Before You Get a Chance" },
      {
        kind: "p",
        text: "Customers trust other customers more than they trust your advert.",
      },
      {
        kind: "p",
        text: "97% of consumers read online reviews for local businesses (BrightLocal, Local Consumer Review Survey 2026). And 93% have made a purchase after reading reviews.",
      },
      {
        kind: "p",
        text: "Reviews are the first thing a stranger checks \u2014 and what decides whether they call you or your competitor.",
      },
      {
        kind: "p",
        text: "Picture two dentists side by side on Google. One has 120 reviews and 4.8 stars. The other has 4 reviews, none recent. Which one gets the call? Almost always the first. Reviews are proof \u2014 and proof is what turns a stranger into a customer.",
      },
      {
        kind: "callout",
        text: "97% of customers read reviews before choosing a local business \u2014 and 93% have bought something after reading them.",
      },
      { kind: "h2", text: "How Many Reviews Is Enough?" },
      {
        kind: "p",
        text: "47% of consumers will not use a business with fewer than 20 reviews, and only 9% would use one with five or fewer (BrightLocal, 2026). With 6 reviews, more than nine in ten people who find you may leave before they call.",
      },
      {
        kind: "p",
        text: "And the bar is rising. 68% of consumers now require at least 4 stars \u2014 up from 55% a year ago \u2014 and 31% require 4.5 stars or more, nearly double the 17% in 2025.",
      },
      {
        kind: "p",
        text: "But the total is only half the story. Recency matters just as much: 74% of consumers only care about reviews from the last three months, and 32% look for reviews from the last two weeks. A business with 200 reviews from two years ago looks quieter than one with 30 from this month \u2014 a steady flow of new reviews beats one big burst followed by silence.",
      },
      {
        kind: "callout",
        text: "You need at least 20 reviews \u2014 and they need to be recent. 74% of customers only trust reviews from the last three months.",
      },
      { kind: "h2", text: "How to Ask for Reviews the Right Way" },
      {
        kind: "p",
        text: "Most customers will leave a review if you ask \u2014 they just never get asked.",
      },
      {
        kind: "p",
        text: "94% of consumers are open to writing reviews, and 28% say they always write one when asked (BrightLocal, 2026). So the whole game is asking.",
      },
      {
        kind: "p",
        text: "Ask every customer, not just the happy ones. This is not just good manners \u2014 it is Google's rule. Asking only the customers you expect to praise you is called \"review gating,\" and Google bans it.",
      },
      {
        kind: "p",
        text: "Ask at the right moment. The best time is right after the job is done: the bill paid, the treatment finished, the delivery arrived. A follow-up 48 to 72 hours later catches the people who did not act straight away. After a week, most have forgotten.",
      },
      {
        kind: "p",
        text: "Make it one tap. Your Google Business Profile gives you a short review link and a QR code. Send the link by WhatsApp or email, or print the QR code on the receipt or a small counter card. The easier it is, the more reviews you get.",
      },
      {
        kind: "p",
        text: "Use honest words. Ask for an honest review \u2014 never ask for \"five stars.\" One line is enough: \"Thank you for visiting today. If you have a minute, we would love your honest review on Google.\"",
      },
      {
        kind: "callout",
        text: "Ask every customer, at the moment the job is done, with one tap. Most people will say yes \u2014 they were just never asked.",
      },
      { kind: "h2", text: "What Google Forbids \u2014 Don't Risk Your Profile" },
      {
        kind: "p",
        text: "Getting reviews the wrong way can cost you more than having no reviews at all.",
      },
      {
        kind: "p",
        text: "Google removed over 292 million policy-violating reviews in 2025, and restricted more than 782,000 accounts (Google, 2026). Break the rules and your reviews can be hidden, new ones blocked, or a public warning shown on your profile.",
      },
      {
        kind: "p",
        text: "Never do these four things:",
      },
      {
        kind: "list",
        items: [
          "Never offer anything for a review \u2014 no discounts, freebies, or payment, not for leaving one, and not for changing or removing a bad one",
          "Never ask only happy customers \u2014 asking everyone is the rule; cherry-picking is review gating, and it is banned",
          "Never write reviews yourself, or ask staff and family to \u2014 Google can spot them, and they get removed",
          "Never buy reviews \u2014 fake reviews are now banned under the FTC's consumer review rule too, and honest competitors can report them",
        ],
      },
      {
        kind: "p",
        text: "The allowed way is simple: ask every real customer, once, politely, for their honest words. That is all it takes.",
      },
      {
        kind: "callout",
        text: "Never pay for a review, never offer a discount for one, and never ask only happy customers. Google can hide your reviews \u2014 or your whole profile.",
      },
      { kind: "h2", text: "Reply to Every Review \u2014 Especially the Bad Ones" },
      {
        kind: "p",
        text: "Getting the review is only half the job. Replying is the other half \u2014 and it is where most businesses fail.",
      },
      {
        kind: "p",
        text: "80% of consumers say they are more likely to use a business that responds to all of its reviews, good and bad (BrightLocal, 2026). 89% expect a reply at all, and 81% expect it within a week. 19% now expect a same-day reply.",
      },
      {
        kind: "p",
        text: "A reply does three things at once. It thanks the customer. It shows the next hundred people reading that you care. And it tells Google your business is active.",
      },
      {
        kind: "p",
        text: "For a good review: keep it short and specific. \"Thank you, Sarah \u2014 glad the colour came out exactly how you wanted it. See you next time!\" beats a copied-and-pasted \"Thanks!\" every time.",
      },
      {
        kind: "p",
        text: "For a bad review: stay calm, stay polite, and never argue in public. Thank them, apologise briefly, and invite them to contact you directly so you can fix it. A graceful reply to a bad review often impresses future customers more than ten five-star reviews do.",
      },
      {
        kind: "callout",
        text: "80% of customers are more likely to choose a business that replies to every review. A kind reply to a bad review wins more trust than ten five-star ones.",
      },
      { kind: "h2", text: "Reviews Now Feed AI Answers Too" },
      {
        kind: "p",
        text: "There is a new reason reviews matter in 2026 \u2014 and it is growing fast.",
      },
      {
        kind: "p",
        text: "45% of consumers now use AI tools like ChatGPT for local business recommendations, up from just 6% a year earlier (BrightLocal, 2026). And 82% of them read the AI-generated summary of a business's reviews.",
      },
      {
        kind: "p",
        text: "AI tools recommend businesses with strong review profiles. In a 2026 study of 10,000 businesses, the ones ChatGPT and Perplexity could find and recommend averaged 133 Google reviews. The ones the AI tools could not find averaged just 11.",
      },
      {
        kind: "p",
        text: "That is the new gap: plenty of recent reviews gets you recommended by AI. Almost none, and you simply do not appear.",
      },
      {
        kind: "callout",
        text: "AI now recommends businesses by their reviews. In one 2026 study, businesses AI could find averaged 133 reviews \u2014 the invisible ones averaged 11.",
      },
      { kind: "h2", text: "Put Your Reviews on Your Website" },
      {
        kind: "p",
        text: "Reviews should not live only on Google. They belong on your website too \u2014 where they do their best work.",
      },
      {
        kind: "p",
        text: "When someone clicks from Google to your website, they are one step from calling or booking. Real reviews on your homepage and service pages are the last push they need.",
      },
      {
        kind: "p",
        text: "Three places work hardest:",
      },
      {
        kind: "list",
        items: [
          "Your homepage \u2014 a short row of your best recent reviews, with the customer's first name, right under your headline. A stranger trusts you in seconds.",
          "Your service pages \u2014 a review about that exact service next to the booking button: a bride praising her wedding hair, a homeowner praising a new bathroom.",
          "A dedicated reviews page \u2014 every review in one place, with a link to leave one.",
        ],
      },
      {
        kind: "p",
        text: "Your Google Business Profile brings people to you. Your reviews convince them. Your website closes the deal.",
      },
      {
        kind: "callout",
        text: "Put real reviews on your homepage and service pages \u2014 next to the booking button, where they turn a visitor into a customer.",
      },
      { kind: "h2", text: "Reviews Are Not Luck" },
      {
        kind: "p",
        text: "Reviews are not luck. They are a habit: ask every customer, make it one tap, reply to every review, and keep it going all year round.",
      },
      {
        kind: "p",
        text: "Start small. This week, ask your next five customers. Send the link by WhatsApp the same day the job is done. Reply to every review that comes in. In a month, you will have more reviews than most competitors \u2014 and soon, customers will choose you because of what other customers said.",
      },
      {
        kind: "p",
        text: "Want your reviews working for you on a website that turns visitors into bookings? CRAFTLOGIC will design a free homepage concept for you first \u2014 so you can see the design, with your reviews on it, before you decide anything. Once you approve it, you get an exact, all-inclusive price, with no hidden costs.",
      },
      {
        kind: "p",
        text: "See more about how we work at CRAFTLOGIC (https://craftlogic.live/) \u2014 or get in touch through our contact page (https://craftlogic.live/#contact).",
      },
    ],
  },
  {
    slug: "how-to-get-chatgpt-to-recommend-your-business",
    title: "How to Get ChatGPT to Recommend Your Business in 2026",
    description: "45% of customers now ask AI for local recommendations \u2014 up from 6% last year. Learn how ChatGPT picks businesses, and how your website gets you named.",
    date: "November 24, 2026",
    published: "2026-11-24",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A customer needs a plumber. A dentist. A med spa appointment.",
      },
      {
        kind: "p",
        text: "They no longer open Google and scroll ten blue links. They ask their phone: \"Who is the best plumber near me?\"",
      },
      {
        kind: "p",
        text: "ChatGPT answers with two or three names. The customer calls one. If your business is not named, you were never in the conversation. The customer did not reject you \u2014 they never saw you.",
      },
      {
        kind: "p",
        text: "This is not the future \u2014 it is already happening. BrightLocal's 2026 research found 45% of consumers used AI tools for local recommendations in the past year, up from just 6% a year earlier.",
      },
      {
        kind: "image",
        src: "/blog-images/how-to-get-chatgpt-to-recommend-your-business.jpg",
        alt: "A happy customer outside a modern shopfront asking her phone for a local business recommendation, the business owner smiling beside her",
      },
      {
        kind: "callout",
        text: "The search box became an answer box. Customers no longer see ten results \u2014 they see two or three names. Page one is no longer enough; you have to be in the answer.",
      },
      { kind: "h2", text: "What Changed in 2026" },
      {
        kind: "p",
        text: "The shift was fast: 31% of consumers now use ChatGPT for local businesses and 23% Google's AI Mode (BrightLocal 2026, 1,002 US consumers).",
      },
      {
        kind: "p",
        text: "And people trust what they hear: 63% of active AI users trust these tools.",
      },
      {
        kind: "p",
        text: "Pew Research found users clicked a traditional result in only 8% of visits when an AI summary appeared, down from 15%. Ahrefs measured a 34.5% lower click-through rate for the top page with an AI Overview.",
      },
      {
        kind: "p",
        text: "Fewer clicks are available, and the ones that remain go to the businesses AI names.",
      },
      {
        kind: "callout",
        text: "45% of customers now ask AI for recommendations, up from 6% in one year. The businesses that get named win the call; the rest never appear.",
      },
      { kind: "h2", text: "How ChatGPT Actually Picks a Business" },
      {
        kind: "p",
        text: "ChatGPT is not a directory \u2014 there is no form to fill in and no fee to pay to be listed.",
      },
      {
        kind: "p",
        text: "When someone asks, it searches the web, reads what comes back, and writes an answer with citations \u2014 from search results, review platforms, \"best of\" lists, directories, and your own website.",
      },
      {
        kind: "p",
        text: "Since July 2026, Yelp licenses its reviews and photos to OpenAI \u2014 ChatGPT reads Yelp directly. Google's Gemini and AI Mode draw on your Google Business Profile: categories, hours, photos, and reviews.",
      },
      {
        kind: "p",
        text: "And the competition is thinner than it looks. SOCi's 2026 Local Visibility Index, of nearly 350,000 locations, found that ChatGPT recommended just 1.2% of them. Perplexity named 7.4%, Gemini 11% \u2014 against 35.9% appearing in Google's local 3-pack.",
      },
      {
        kind: "p",
        text: "Only about one in a hundred local businesses gets named \u2014 good news, because the bar to stand out is lower than it looks.",
      },
      {
        kind: "callout",
        text: "No form, no fee. AI recommends you because the sources it reads agree: you are real, well-reviewed, and clear about what you do and where.",
      },
      { kind: "h2", text: "5 Things That Decide Whether AI Names Your Business" },
      { kind: "h2", text: "1. A Website AI Can Actually Read" },
      {
        kind: "p",
        text: "AI can only recommend what it can read. Your website must be crawlable, fast, and open to AI crawlers.",
      },
      {
        kind: "p",
        text: "OpenAI says its crawler, OAI-SearchBot, decides whether a site can appear in ChatGPT answers \u2014 and sites that block it \"will not be shown in ChatGPT search answers.\"",
      },
      {
        kind: "p",
        text: "If your website is broken, slow, or blocks crawlers, you are invisible to AI before the conversation starts.",
      },
      {
        kind: "callout",
        text: "Check that your website does not block OAI-SearchBot. A site AI cannot read is a business AI cannot recommend.",
      },
      { kind: "h2", text: "2. Plain Answers to Real Questions" },
      {
        kind: "p",
        text: "AI repeats what is easy to extract: pages that answer the exact question a customer would ask, in plain language.",
      },
      {
        kind: "p",
        text: "Give every important service its own page: who it is for, what is included, where, what it costs, and how to book. Start with the direct answer, then add detail.",
      },
      {
        kind: "p",
        text: "A page that says \"best dentist\" ten times tells AI nothing. A page that says \"gentle teeth cleaning for nervous patients in Manchester, from $45, book online today\" tells it everything.",
      },
      {
        kind: "callout",
        text: "Write the way customers ask. \"Who fixes a leaking tap in Leeds on a Sunday?\" is the question \u2014 your page should be the answer.",
      },
      { kind: "h2", text: "3. Real Reviews \u2014 Recent, and Replied To" },
      {
        kind: "p",
        text: "Reviews are the fuel of AI recommendations: 97% of AI users sometimes double-check an AI recommendation against real reviews (BrightLocal).",
      },
      {
        kind: "p",
        text: "That means two things: recent reviews on a steady basis, not five old ones from two years ago, and a reply to every review. Replying makes you look active and trusted \u2014 to customers and to AI alike.",
      },
      {
        kind: "p",
        text: "Ask every happy customer the day the job is finished, send the review link the same day, and reply when it comes in.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished. One fresh, honest review beats ten old ones.",
      },
      { kind: "h2", text: "4. The Same Name, Address, and Phone \u2014 Everywhere" },
      {
        kind: "p",
        text: "AI trusts agreement: when your website, your Google profile, and every directory all say the same name, address, and phone number, AI believes you are real.",
      },
      {
        kind: "p",
        text: "When they disagree, AI is not sure which is you, so it names someone else.",
      },
      {
        kind: "p",
        text: "Keep one real business name everywhere, and fill your Google Business Profile in completely: the right category, full hours, services, photos, and website link \u2014 matched character for character on your website.",
      },
      {
        kind: "callout",
        text: "Same name, same address, same phone \u2014 on your website, your Google profile, and every listing. One mismatch can cost you the recommendation.",
      },
      { kind: "h2", text: "5. Mentions on Lists Other People Write" },
      {
        kind: "p",
        text: "Here is the signal most owners underestimate. Whitespark's 2026 Local Search Ranking Factors, scored by 47 experts, put presence on expert-curated \"best of\" lists as the top factor for AI visibility.",
      },
      {
        kind: "p",
        text: "A 2026 study by Position Digital found the same: most AI recommendations cited independent lists and roundups, not the brand's own website.",
      },
      {
        kind: "p",
        text: "AI treats an independent site naming you as more trustworthy than you naming yourself. So get listed where your town's best businesses are listed: local \"best of\" guides, industry directories, and review platforms. Honest mentions carry more weight than anything you write about yourself.",
      },
      {
        kind: "callout",
        text: "An independent site naming you beats you naming yourself. Earn mentions on \"best of\" lists and directories \u2014 AI trusts them most.",
      },
      { kind: "h2", text: "What NOT to Do" },
      {
        kind: "p",
        text: "No trick, no shortcut: no agency can guarantee an AI recommendation \u2014 any promise otherwise is a sales pitch.",
      },
      {
        kind: "p",
        text: "Do not buy fake reviews. Google removed 292 million+ policy-violating reviews in 2025, and review gating and paid reviews are banned. Fake proof gets you removed, not recommended.",
      },
      {
        kind: "p",
        text: "Do not stuff pages with keywords or hide text for crawlers. AI reads like a careful customer and ignores pages that try to game it.",
      },
      {
        kind: "callout",
        text: "Fake reviews are the fastest way to disappear from AI answers. One real review beats ten fake ones \u2014 every time.",
      },
      { kind: "h2", text: "The 5-Minute Test \u2014 Try It Tonight" },
      {
        kind: "p",
        text: "See exactly where you stand tonight, in five minutes:",
      },
      {
        kind: "list",
        items: [
          "Ask AI yourself. Log out of ChatGPT and ask three questions a real customer would ask \u2014 your service, your town, a real detail, like \"best dentist in Manchester for a nervous patient.\" Are you named? Are your competitors?",
          "Check your crawler access. Ask whoever built your website whether OAI-SearchBot is allowed \u2014 if it is blocked, ChatGPT cannot show you at all.",
          "Check your Google Business Profile: complete \u2014 category, hours, services, photos, reviews \u2014 with the name, address, and phone identical to your website?",
        ],
      },
      {
        kind: "p",
        text: "If AI does not name you tonight, that is your starting point, not a verdict \u2014 fix the first gap and test again in a month.",
      },
      {
        kind: "callout",
        text: "Five minutes, three questions, one honest answer. If AI does not name you tonight, fix the first gap \u2014 that is the customer you win back first.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "SEO has not died \u2014 its job has changed. It is now the supply chain for AI answers.",
      },
      {
        kind: "p",
        text: "The same fundamentals still decide whether you get found: a fast, readable website, plain answers, fresh reviews, consistent details, honest mentions. What changed is the prize \u2014 not a click on page one, but your name in the answer itself.",
      },
      {
        kind: "p",
        text: "Fix this now, while only 1% are named, and yours will be the name customers hear first for years.",
      },
      {
        kind: "p",
        text: "That is exactly what CRAFTLOGIC (https://craftlogic.live/) builds: fast, professional websites customers trust, that AI tools can read, understand, and recommend.",
      },
      {
        kind: "p",
        text: "Start with a free homepage concept: see the real design for your business first \u2014 services, town, reviews \u2014 written the way customers and AI both understand. Only when you like it do we agree an exact, all-inclusive quote. No hidden costs, no surprises, no pressure.",
      },
      {
        kind: "p",
        text: "Ready to be the business ChatGPT names first? Visit CRAFTLOGIC (https://craftlogic.live/) and get in touch through our contact page (https://craftlogic.live/#contact) to claim your free homepage concept.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How does ChatGPT choose which business to recommend?",
      },
      {
        kind: "p",
        text: "ChatGPT searches the web and reads search results, review platforms, best-of lists, directories, and your website, then names the businesses the sources agree are real, well-reviewed, and clear about what they do and where. There is no form to fill in and no fee to pay to be listed.",
      },
      {
        kind: "p",
        text: "Can I pay ChatGPT to recommend my business?",
      },
      {
        kind: "p",
        text: "No \u2014 ChatGPT does not sell recommendations, and any agency promising a guaranteed mention is selling a pitch, not a result. The only way in is through the sources AI reads: your website, your reviews, your Google profile, and independent lists that name you.",
      },
      {
        kind: "p",
        text: "How many reviews does my business need for AI to recommend it?",
      },
      {
        kind: "p",
        text: "There is no fixed number, but recent reviews matter far more than old ones \u2014 97% of AI users double-check an AI recommendation against real reviews. A steady flow of fresh reviews, with a reply to each one, is what makes AI trust you.",
      },
      {
        kind: "p",
        text: "Does my website need special code for AI to find it?",
      },
      {
        kind: "p",
        text: "No special code \u2014 just a fast, crawlable website that does not block AI crawlers such as OAI-SearchBot. If your site blocks the crawler, ChatGPT cannot show you at all, so ask whoever built your site to check.",
      },
    ],
  },
  {
    slug: "how-ai-chatbot-website-wins-customers",
    title: "How an AI Chatbot on Your Website Wins Customers in 2026",
    description: "39% of customers message outside working hours. See how an AI chatbot answers instantly, books appointments and captures leads for you while you sleep.",
    date: "November 25, 2026",
    published: "2026-11-25",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "39% of the chats customers start with a website AI assistant begin outside 9 a.m. to 6 p.m. That is the finding from 5,470 real website conversations analysed in 2026 \u2014 and it is the simplest reason a chatbot matters. Your customers do not stop having questions when your shop closes. An AI chatbot answers them anyway, in seconds, while you sleep.",
      },
      {
        kind: "image",
        src: "/blog-images/how-ai-chatbot-website-wins-customers.jpg",
        alt: "A friendly small business owner smiling at a laptop on a shop counter, the laptop screen showing a neat AI chat window with a customer question and an instant helpful answer",
      },
      {
        kind: "callout",
        text: "39% of website AI chats start outside working hours. (Chatonbo Research, 5,470 chats, June\u2013September 2026)",
      },
      { kind: "h2", text: "What Is an AI Chatbot on a Business Website?" },
      {
        kind: "p",
        text: "An AI chatbot is a small chat window on your website that talks to visitors like a helpful member of staff. A customer types a question \u2014 \"What time do you open?\", \"How much is a haircut?\", \"Do you deliver?\" \u2014 and the bot answers instantly, using your real hours, prices, services and booking page.",
      },
      {
        kind: "p",
        text: "It is not the clumsy pop-up of five years ago that only understood three phrases. A modern AI chatbot understands normal, messy human questions, remembers the conversation, and knows when to hand over to a real person. Think of it as your best receptionist, working 24 hours a day, never tired and never forgetting an answer.",
      },
      { kind: "h2", text: "Why Customers Message at 2 a.m. \u2014 and What It Costs You to Miss Them" },
      {
        kind: "p",
        text: "Customers search and decide on their own schedule, not yours. They check a salon's prices at 11 p.m. after the kids are asleep. They ask a dentist about a toothache on a Sunday. They compare two restaurants at midnight before booking lunch.",
      },
      {
        kind: "p",
        text: "74% of consumers now expect service to be available 24/7 (Zendesk CX Trends 2026). And speed decides who wins: answering a lead within five minutes makes you 21 times likelier to qualify it than waiting 30 minutes (MIT and InsideSales study).",
      },
      {
        kind: "p",
        text: "When nobody answers, the customer does not wait. They open the next business on Google. That is the real cost of a silent website \u2014 not a complaint, just a quiet lost sale you never hear about.",
      },
      {
        kind: "callout",
        text: "A lead answered in 5 minutes is 21 times likelier to become a customer than one answered in 30. Speed is the sale.",
      },
      { kind: "h2", text: "What Can an AI Chatbot Actually Do for a Small Business?" },
      {
        kind: "p",
        text: "A good chatbot does the repetitive work that eats your day, so you only handle the conversations that truly need a human.",
      },
      {
        kind: "list",
        items: [
          "Answer the same 10 questions, instantly. Hours, location, prices, services, delivery, parking, \"Do you have this in stock?\" \u2014 the questions every business hears daily. Industry benchmarks put the share of routine questions a well-set-up bot can handle at 40\u201370%.",
          "Take bookings and enquiries while you work. A salon chatbot books the appointment. A clinic bot takes the enquiry. A restaurant bot confirms the table. The customer gets an answer in seconds, and you get a booking without a phone call.",
          "Capture leads that would otherwise leave. In the 2026 study of 5,470 real chats, 12.8% ended with the visitor leaving an email address or phone number \u2014 one in eight visitors handing you their details, because the bot asked at the right moment.",
          "Answer order and delivery questions. \"Where is my order?\" is the top question on online shops. A bot connected to your orders answers it in seconds, instead of a customer waiting hours for an email reply.",
          "Hand over to a human, cleanly. When the question is complicated or high-value, the bot passes the full conversation to you \u2014 so the customer never has to repeat themselves.",
        ],
      },
      {
        kind: "callout",
        text: "One in eight website chats ends with the visitor leaving their email or phone number. A chatbot is a lead machine, not just a help desk.",
      },
      { kind: "h2", text: "AI Chatbot vs. Contact Form vs. Phone Only \u2014 What Actually Works?" },
      {
        kind: "list",
        items: [
          "Answer in seconds: AI chatbot \u2014 yes, 24/7. Contact form \u2014 no, hours or days. Phone only \u2014 only when you pick up.",
          "Works after hours: AI chatbot \u2014 yes. Contact form \u2014 yes, but no reply yet. Phone only \u2014 no.",
          "Books or takes an enquiry: AI chatbot \u2014 yes, instantly. Contact form \u2014 yes, slowly. Phone only \u2014 yes, if you answer.",
          "Captures the visitor's details: AI chatbot \u2014 yes, in the chat. Contact form \u2014 only if they fill it in. Phone only \u2014 only if they call.",
          "Costs you staff time per question: AI chatbot \u2014 almost none. Contact form \u2014 reading and replying later. Phone only \u2014 full attention each call.",
          "Customer waits: AI chatbot \u2014 seconds. Contact form \u2014 hours. Phone only \u2014 until you are free.",
        ],
      },
      {
        kind: "p",
        text: "A form makes customers wait, a phone makes them call, and a chatbot meets them where they already are \u2014 typing a question into your website at whatever hour suits them.",
      },
      { kind: "h2", text: "How Much Does a Chatbot Cost in 2026?" },
      {
        kind: "p",
        text: "For most small businesses, a purpose-built AI chatbot costs roughly $50\u2013$200 a month \u2014 less than one day of a part-time receptionist's pay. The exact price depends on conversation volume and which tools it connects to, such as your booking system or online shop.",
      },
      {
        kind: "p",
        text: "Compare that with the other side of the maths. An AI-handled interaction costs around $0.50, against roughly $6 for a human-handled one (Juniper Research). And businesses that deploy chatbots well typically cut support costs by about 30%, a figure first estimated by IBM and still cited across the industry today.",
      },
      {
        kind: "callout",
        text: "A chatbot costs about $50\u2013$200 a month. One extra booking a week usually pays for it many times over.",
      },
      { kind: "h2", text: "5 Steps to Add a Chatbot to Your Website" },
      {
        kind: "p",
        text: "You do not need to be technical. A good setup follows five simple steps:",
      },
      {
        kind: "list",
        items: [
          "List your top 10 customer questions. Hours, prices, services, location, booking, delivery, returns. These are the answers your bot must know perfectly.",
          "Feed it your real business information. Services, prices, booking link, policies \u2014 the bot should only answer from your real details, never invent them.",
          "Connect it to your booking or shop. A bot that can actually book an appointment or check an order is ten times more useful than one that only chats.",
          "Build in a human hand-off from day one. Every conversation should have a clear path to a real person: \"Would you like me to pass this to the team?\" Customers trust a bot far more when they know a human is one tap away.",
          "Check the conversations every week. Every question the bot could not answer is a gap on your website \u2014 fix the page, and the bot gets smarter too.",
        ],
      },
      {
        kind: "callout",
        text: "Read your chatbot's conversations every week. Every question it could not answer is a gap on your website \u2014 fix the page.",
      },
      { kind: "h2", text: "The Mistakes That Make Customers Hate Chatbots" },
      {
        kind: "p",
        text: "A bad chatbot is worse than no chatbot. Avoid these four mistakes:",
      },
      {
        kind: "list",
        items: [
          "Pretending to be human. A bot that says \"Hi, I'm Sarah\" and then fails a simple question destroys trust. A short, honest line \u2014 \"I'm the assistant here, I can help with hours, prices and bookings\" \u2014 builds it.",
          "No way to reach a person. Only about 1% of website AI chats include a request for a human \u2014 but for that 1%, the hand-off must work instantly. A bot that traps a frustrated customer is a reputation problem.",
          "Stale answers. A bot that quotes last year's prices or old opening hours is worse than silence. Update the bot whenever you change a price, a service, or your hours.",
          "Hiding the bot. A chatbot buried in a corner nobody sees helps nobody. Put it where visitors actually look \u2014 bottom right, on every page, ready when they need it.",
        ],
      },
      {
        kind: "p",
        text: "See how CRAFTLOGIC builds websites that work this way in our portfolio at craftlogic.live/work (https://craftlogic.live/work), and what we can build for your business at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "Get a Free Homepage Preview" },
      {
        kind: "p",
        text: "Your customers are already asking questions at hours you cannot staff. A website with an AI chatbot answers them, books them, and captures their details \u2014 while you focus on the work only you can do.",
      },
      {
        kind: "p",
        text: "Claim your Free Homepage Preview today at https://craftlogic.live, or reach out at info@craftlogic.live before you pay anything. See what your business could look like online \u2014 then decide.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much does an AI chatbot cost for a small business in 2026?",
      },
      {
        kind: "p",
        text: "Most small business chatbots cost about $50\u2013$200 a month, depending on conversation volume and integrations. One extra booking a week usually covers the cost, and well-run deployments cut support costs by around 30%.",
      },
      {
        kind: "p",
        text: "Will an AI chatbot replace my staff?",
      },
      {
        kind: "p",
        text: "No. A chatbot handles the routine 40\u201370% of questions \u2014 hours, prices, bookings, order status \u2014 and hands the rest to a real person. It removes the repetitive work so your team can focus on customers who truly need a human.",
      },
      {
        kind: "p",
        text: "What questions do customers ask a website chatbot most?",
      },
      {
        kind: "p",
        text: "Business hours, prices, services, location, order status, and \"can I talk to a person?\" are the most common. A good bot answers these instantly from your real business details and captures the visitor's contact information when they are ready.",
      },
      {
        kind: "p",
        text: "Can an AI chatbot take bookings on my website?",
      },
      {
        kind: "p",
        text: "Yes \u2014 when it is connected to your booking system, a chatbot can book appointments, take enquiries, and confirm reservations in seconds, 24/7. Customers get an instant answer and you get the booking without a phone call.",
      },
    ],
  },
  {
    slug: "turn-website-visitors-into-orders",
    title: "How to Turn Website Visitors Into Online Orders in 2026",
    description: "70% of online shoppers abandon their carts. Learn the 2026 fixes \u2014 clear shipping costs, faster checkout, trust signals \u2014 that turn visitors into buyers.",
    date: "November 26, 2026",
    published: "2026-11-26",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "70 out of every 100 shoppers who add a product to an online cart leave without buying anything. That is the average cart abandonment rate in 2026 \u2014 70.22%, measured across 50 studies by the Baymard Institute.",
      },
      {
        kind: "p",
        text: "Your store is not broken. But every surprise cost, every slow page, and every extra form field is quietly sending buyers to a competitor who makes buying easier.",
      },
      {
        kind: "image",
        src: "/blog-images/turn-website-visitors-into-orders.jpg",
        alt: "A small online store owner packing cardboard parcels at a tidy table, a laptop beside her showing a clean online shop",
      },
      { kind: "h2", text: "What Is a Good Conversion Rate for an Online Store in 2026?" },
      {
        kind: "p",
        text: "Conversion rate is simple: out of 100 visitors, how many buy? For the median Shopify store in late 2026, the answer is about 1.3 out of 100 (Littledata, August\u2013November 2026). The top 20% of stores convert 2.8% or more, and the top 10% reach 3.6%.",
      },
      {
        kind: "p",
        text: "That gap is the whole opportunity. If your store moves from 1.3% to 2.6%, you double your orders from the same traffic \u2014 without spending a dollar more on ads. Before you chase more visitors, check where your store sits.",
      },
      {
        kind: "list",
        items: [
          "Food and beverage: 6.22% conversion (Shopify, 2026).",
          "Beauty and personal care: 4.94% conversion.",
          "Fashion and apparel: 3.06% conversion.",
          "Consumer goods: 2.85% conversion.",
          "Home and furniture: 1.41% conversion.",
          "Luxury and jewellery: 0.94% conversion.",
        ],
      },
      {
        kind: "p",
        text: "Do not compare a jewellery store to a food shop. Compare your store to your own numbers last month, and to the median for your industry.",
      },
      {
        kind: "callout",
        text: "A store at 1% that reaches 2% has doubled its sales. Small fixes beat big traffic.",
      },
      { kind: "h2", text: "Why Do Shoppers Leave Without Buying?" },
      {
        kind: "p",
        text: "Most shoppers do not leave because they dislike your product. They leave because buying feels hard, slow, or risky. The research points to the same four reasons again and again:",
      },
      {
        kind: "list",
        items: [
          "Unexpected costs. About 40% of shoppers abandon a cart because shipping, tax, or fees appear only at the last step (Baymard Institute). The price they agreed to is not the price they are asked to pay.",
          "Slow pages. Slow websites increase abandonment by 75% (Triple Whale, 2026). On a phone, every extra second of loading costs real orders.",
          "A checkout that asks too much. 34% of started checkout forms are never finished (Zuko). Forced account creation and long forms are the usual cause.",
          "No reason to trust. An unknown store with no reviews, no real photos, and no clear return policy feels like a gamble \u2014 and shoppers do not gamble with their money.",
        ],
      },
      {
        kind: "callout",
        text: "Show the full price \u2014 product, shipping, and tax \u2014 before the checkout button, not after it.",
      },
      { kind: "h2", text: "How Do You Fix a Checkout That Loses Sales?" },
      {
        kind: "p",
        text: "Fix the checkout first, because that is where buyers are closest to paying. Work through this checklist in order:",
      },
      {
        kind: "list",
        items: [
          "Show shipping costs early \u2014 on the product page or in the cart, never as a surprise at the end.",
          "Offer guest checkout. Let buyers pay without creating an account; you can invite them to register after the order.",
          "Cut the form to the minimum. Name, address, payment \u2014 that is enough. Every extra field costs sales.",
          "Add one-click payment: Apple Pay, Google Pay, or Shop Pay. Typing a card number on a phone is where many sales die.",
          "Show progress \u2014 \"Step 2 of 3\" \u2014 so buyers know the end is near.",
        ],
      },
      {
        kind: "p",
        text: "Baymard Institute estimates that better checkout design alone can lift conversion by about 35% for a large online store. For a small store, even half of that is a serious increase in orders.",
      },
      {
        kind: "callout",
        text: "The best checkout is the one the buyer barely notices \u2014 short, clear, and finished in under a minute.",
      },
      { kind: "h2", text: "What Makes Shoppers Trust a Small Online Store?" },
      {
        kind: "p",
        text: "Shoppers cannot touch your product, so they look for proof instead. Trust signals do that job:",
      },
      {
        kind: "list",
        items: [
          "Real photos of your real products \u2014 not stock photos. Show the product from several angles, in use, and in its real packaging.",
          "Reviews on the product page, not hidden on a separate page. Reviews from real buyers answer the question every shopper asks: did this work for someone like me?",
          "A clear return policy in plain words. Trust badges and a clear return policy reduce abandonment by up to 28% (Triple Whale, 2026).",
          "Visible contact details \u2014 a real email, a phone or WhatsApp number, and a delivery time that is honest.",
        ],
      },
      {
        kind: "p",
        text: "Trust is not a design trick. It is the difference between a visitor who thinks \"maybe later\" and one who clicks \"buy now\".",
      },
      {
        kind: "callout",
        text: "A clear return policy is not a cost \u2014 it is a sales tool. Shoppers buy more when returning feels safe.",
      },
      { kind: "h2", text: "Does Your Online Store Work on a Phone?" },
      {
        kind: "p",
        text: "Most of your visitors are on a phone \u2014 mobile is now about three quarters of online store traffic (Dynamic Yield, late 2026). Yet on many small stores, desktop still converts far better: Contentsquare's 2026 data puts desktop conversion 74% higher than mobile. That gap is not your customers' fault. It is your store's mobile experience.",
      },
      {
        kind: "p",
        text: "Check three things on your own phone today: can you read the price without zooming, is the buy button reachable with one thumb, and can you pay with a mobile wallet in seconds? If any answer is no, your mobile visitors are leaving \u2014 quietly, every day.",
      },
      {
        kind: "callout",
        text: "Test your own store on your phone today. If buying feels hard for you, it feels hard for your customers too.",
      },
      { kind: "h2", text: "How Do You Know What to Fix First?" },
      {
        kind: "p",
        text: "Do not fix everything at once. Walk your funnel in order and find the biggest leak:",
      },
      {
        kind: "list",
        items: [
          "Visitors to product views: few views means your homepage or ads send people to the wrong place.",
          "Product views to add to cart: few adds means the product page is weak \u2014 photos, price, or trust.",
          "Add to cart to checkout: many carts but few checkouts means a price surprise or a checkout problem.",
          "Checkout to order: many started checkouts but few orders means the form is too long or payment fails.",
        ],
      },
      {
        kind: "p",
        text: "Fix the biggest drop first, change one thing at a time, and watch the numbers for two weeks. That is how a small store climbs from the median toward the top 20% \u2014 one leak at a time.",
      },
      {
        kind: "callout",
        text: "Fix the biggest leak first, one change at a time, so you know exactly what worked.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "You do not need more traffic first. You need more of the visitors you already have to finish buying. A store at 1.3% that reaches 2.6% doubles its revenue without a single extra visitor \u2014 and the fixes are practical: honest prices, a short checkout, real photos, clear returns, and a store that works beautifully on a phone.",
      },
      {
        kind: "p",
        text: "That is what a well-built online store does. It removes every reason not to buy, one by one.",
      },
      {
        kind: "p",
        text: "Want to see what your store could look like when buying feels effortless? Claim a Free Homepage Preview at craftlogic.live (https://craftlogic.live) \u2014 see the design first, get an exact quote, and decide with zero pressure. Or write to us at info@craftlogic.live. Visit craftlogic.live/#contact (https://craftlogic.live/#contact) to start.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "What is a good conversion rate for a small online store in 2026?",
      },
      {
        kind: "p",
        text: "The median Shopify store converts about 1.3% of sessions (Littledata, August\u2013November 2026). The top 20% reach 2.8% or more, so a realistic goal for a small store is to climb from the median toward 2\u20133% by fixing checkout friction first.",
      },
      {
        kind: "p",
        text: "Why is my cart abandonment rate so high?",
      },
      {
        kind: "p",
        text: "The 2026 average is 70.22% (Baymard Institute), so a high rate is normal \u2014 but it is usually driven by unexpected costs at checkout, slow pages, or a long form. Showing full costs early and shortening checkout are the two fastest fixes.",
      },
      {
        kind: "p",
        text: "How can I increase online sales without spending on ads?",
      },
      {
        kind: "p",
        text: "Improve conversion instead of buying traffic: show shipping costs early, offer guest checkout and mobile wallets, add real product photos and reviews, and speed up the site. A store that moves from 1.3% to 2.6% doubles its orders from the same visitors.",
      },
      {
        kind: "p",
        text: "Do I need a mobile app for my online store?",
      },
      {
        kind: "p",
        text: "For most small stores, no. A fast, mobile-friendly website with one-click payments covers the vast majority of shoppers. An app only makes sense once you have many repeat buyers who order every week.",
      },
    ],
  },
  {
    slug: "google-business-profile-more-calls",
    title: "Get More Calls From Your Google Business Profile in 2026",
    description: "85% of small businesses have a Google Business Profile, but only 35% keep it active. Fix these 7 things and turn your free listing into more calls.",
    date: "November 27, 2026",
    published: "2026-11-27",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "85% of small businesses have a Google Business Profile. Only 35% of them keep it active. That gap is your opening \u2014 because 61% of local searches start on Google Search or Google Maps, and 75% of customers decide within 30 minutes of starting their search (BrightLocal, 2026).",
      },
      {
        kind: "p",
        text: "Your Google Business Profile is free. It sits above your website in search results, it shows your phone number, your hours, and your reviews \u2014 and it has a big Call button. The businesses that win the call are not the ones with the biggest budget. They are the ones whose profile answers the customer's three silent questions in seconds: do you do the job I need, are you open right now, and can I trust you?",
      },
      {
        kind: "image",
        src: "/blog-images/google-business-profile-more-calls.jpg",
        alt: "A smiling small business owner in a bright navy and teal shopfront holding a smartphone showing an incoming call, a laptop beside them showing Google Maps with a location pin and five-star reviews",
      },
      { kind: "h2", text: "What Is a Google Business Profile \u2014 and Why Does It Bring Calls?" },
      {
        kind: "p",
        text: "A Google Business Profile is the free listing Google shows for your business in Search and on Google Maps. When someone searches \"plumber near me\" or \"salon open now\", your profile is what appears \u2014 your name, your star rating, your hours, your photos, and a button to call you.",
      },
      {
        kind: "p",
        text: "For many local businesses, the profile brings more calls than the website does. That is because the customer never has to leave Google: they see you, they trust you, they tap Call. Your website still matters \u2014 it closes the sale after the first tap \u2014 but the profile is what gets you found in the first place.",
      },
      {
        kind: "p",
        text: "What the customer actually sees in those first seconds decides everything: your star rating next to your name, how far away you are, whether you are open right now, and your newest photos. There is no \"about us\" page to read and no scrolling to do. If those four things look right, the call happens. If one of them looks wrong, the customer taps the next listing without a second thought.",
      },
      {
        kind: "callout",
        text: "Think of your profile as your shop window on Google. Your website is the shop itself. Both must look open, honest, and ready.",
      },
      { kind: "h2", text: "Why Most Google Business Profiles Never Bring Calls" },
      {
        kind: "p",
        text: "Most profiles fail quietly. The owner set it up once, years ago, and never touched it again. Here are the five silent problems that cost calls every week:",
      },
      {
        kind: "list",
        items: [
          "The wrong category. A listing under \"Business Service\" never shows up for \"emergency plumber\". Google matches your category to the search \u2014 pick the most specific one that fits your main job.",
          "Empty services. If your services list is blank, Google cannot match you to what the customer typed \u2014 and the customer cannot see that you do the job they need.",
          "Wrong hours. Nothing kills trust faster than a customer driving to a closed shop, or calling a number nobody answers at 7pm. Out-of-date holiday hours cause bad reviews.",
          "Old or missing photos. A profile with two blurry photos from 2021 looks closed, even when you are open. Customers choose the business they can see.",
          "Unanswered reviews. 97% of customers read reviews before choosing a local business (BrightLocal, 2026). A profile with no replies looks like nobody is home.",
        ],
      },
      {
        kind: "p",
        text: "Each of these problems costs the same thing: a customer who was ready to call, and called someone else instead. The profile never tells you about the calls you lost \u2014 you only see the ones that arrived. That is why a neglected profile feels harmless while it quietly hands your work to competitors.",
      },
      {
        kind: "callout",
        text: "Check your profile today as a customer would: search your business on Google Maps. If anything looks wrong, your customers see the same thing.",
      },
      { kind: "h2", text: "How Do I Get More Calls From My Google Business Profile?" },
      {
        kind: "p",
        text: "Seven fixes. All free. Work through them once, then repeat the last three every month.",
      },
      {
        kind: "list",
        items: [
          "Pick the most specific primary category. \"HVAC Contractor\" beats \"Contractor\". \"Hair Salon\" beats \"Beauty Salon\". Add only secondary categories for services you truly offer.",
          "List every service in the customer's words. Write \"emergency drain unblocking\", not trade slang. Add prices where you can \u2014 a price range removes the fear of calling.",
          "Set true hours \u2014 including holiday hours. Update special hours before every public holiday. Test your own call button once a month: does it ring a phone someone answers?",
          "Add 10 real photos. Aim for this mix: 1 shopfront in daylight with your sign clear, 2 of your workspace, 4 of real work in action, 2 of your team, 1 of your products or finished results. Real photos beat stock photos every time.",
          "Ask every customer for a review \u2014 and reply to every one. Ask on the day the job is finished, while the customer is still happy. Reply within a day, with detail: mention the job, thank them by name. Make asking easy: a small card at the counter with a QR code, or a short message after the job with the review link. Never offer a discount for a review \u2014 Google bans that, and it can get reviews removed.",
        ],
      },
      { kind: "h2", text: "What Should You Never Do on Your Google Business Profile?" },
      {
        kind: "p",
        text: "Three mistakes can hurt you more than a blank profile. Never stuff keywords into your business name \u2014 \"Best Plumber London Cheap\" can get your listing suspended, and Google removes keyword-stuffed names. Use your real business name, exactly as it appears on your sign.",
      },
      {
        kind: "p",
        text: "Never buy fake reviews. Google removed over 290 million policy-violating reviews in 2025, and a sudden burst of five-star reviews from strangers is easy to spot. One honest review from a real customer is worth more than twenty fake ones.",
      },
      {
        kind: "p",
        text: "Never use a fake address. A virtual office or PO box for a storefront listing breaks Google's rules. If you visit customers instead of receiving them, set a service area and hide your address \u2014 that is the correct setup for plumbers, cleaners, and mobile services.",
      },
      {
        kind: "callout",
        text: "A suspended profile brings zero calls. Honest details, kept up to date, are the only safe shortcut.",
      },
      {
        kind: "list",
        items: [
          "Post once a week. A short update, an offer, a new service, or a photo of recent work \u2014 each with a Call button. Posts show Google (and customers) that you are active.",
          "Read your numbers once a month. Open the Performance report and write down three numbers: views, calls, and direction requests. Change one thing each month based on what you see.",
        ],
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished. A review asked for three weeks later almost never arrives.",
      },
      {
        kind: "callout",
        text: "Fix the category first. Posts and photos cannot rescue a profile listed under the wrong category.",
      },
      {
        kind: "list",
        items: [
          "Category: a neglected profile is generic, e.g. \"Business Service\"; an active profile uses the most specific, e.g. \"Emergency Plumber\".",
          "Services: a neglected profile is blank or out of date; an active profile lists every service, in customer words.",
          "Photos: a neglected profile has 2 old, blurry photos; an active profile has 10+ fresh, real photos.",
          "Reviews: a neglected profile has few, none answered; an active profile has steady new reviews, every one answered.",
          "Posts: a neglected profile has nothing for months; an active profile has a fresh update every week.",
          "Hours: a neglected profile is wrong on holidays; an active profile is always correct, holidays set.",
          "Result: a neglected profile is seen, then skipped; an active profile is called, visited, booked.",
        ],
      },
      { kind: "h2", text: "How Does Google Decide Which Business Shows First?" },
      {
        kind: "p",
        text: "Google ranks local listings on three factors: relevance (how well your profile matches the search), distance (how close you are to the searcher), and prominence (how well-known and trusted you are \u2014 reviews, photos, mentions). You cannot change your distance. But relevance and prominence are fully in your hands: the right category, complete services, fresh photos, and a steady flow of answered reviews.",
      },
      {
        kind: "p",
        text: "This is also why the top three results \u2014 the map pack \u2014 win most of the calls. 72% of customers look at three or fewer businesses before deciding (BrightLocal, 2026). Your job is to be one of those three, and then to look like the safest choice among them.",
      },
      {
        kind: "p",
        text: "Prominence also grows outside your profile. When your business name, address, and phone number match exactly across your website, your profile, and other directories, Google trusts you more. When local websites mention you, that counts too. The profile is the centre of it \u2014 but the whole web around it either supports it or weakens it.",
      },
      {
        kind: "callout",
        text: "You cannot move your shop closer to the customer. You can move your profile higher \u2014 with relevance and prominence.",
      },
      { kind: "h2", text: "What Happens After Someone Taps Call \u2014 or Clicks Your Website?" },
      {
        kind: "p",
        text: "Your profile sends two kinds of visitors: callers and clickers. Callers want a human now \u2014 so the phone must be answered, and your hours must be true. Clickers land on your website, and the website has exactly the same job: answer in seconds.",
      },
      {
        kind: "p",
        text: "That is where your website must do its part. The visitor who clicks through wants to see your services, your real photos, your reviews, and a call or booking button \u2014 without scrolling or searching. The first screen should answer five things: what you do, where you do it, how to reach you, proof that you are good, and how fast you load on a phone.",
      },
      {
        kind: "p",
        text: "If your website is slow or confusing, the customer goes straight back to Google and calls your competitor instead. See how CRAFTLOGIC builds websites that answer first on our work page at craftlogic.live/work (https://craftlogic.live/work), and the full list of what we build at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      {
        kind: "callout",
        text: "Your profile wins the tap. Your website wins the customer. One without the other leaks half your enquiries.",
      },
      { kind: "h2", text: "How Often Should You Update Your Google Business Profile?" },
      {
        kind: "p",
        text: "Fifteen minutes a month is enough. Same date every month: check your hours, add one new photo, post one update, reply to new reviews, and write down your calls and views. Every three months, re-check your category and services \u2014 businesses change, and profiles should change with them.",
      },
      {
        kind: "p",
        text: "The owners who do this small routine beat the owners who set up a profile once and forgot it. Remember: 85% of small businesses have a profile, but only 35% maintain one. Being in that active 35% is the cheapest advantage in local marketing.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "You do not need ads to get more calls from Google. You need a profile that is complete, honest, and alive: the right category, every service listed, true hours, real photos, fresh reviews with replies, and one post a week. That is fifteen minutes a month \u2014 for the listing that 61% of local customers see first.",
      },
      {
        kind: "p",
        text: "And when they tap through to your website, make sure it answers just as fast. That is what a well-built website does: it turns a tap into a customer.",
      },
      {
        kind: "p",
        text: "Want to see what your business could look like when every tap counts? Claim a Free Homepage Preview at craftlogic.live (https://craftlogic.live) \u2014 see the design first, get an exact quote, and decide with zero pressure. Or write to us at info@craftlogic.live. Visit craftlogic.live/#contact (https://craftlogic.live/#contact) to start.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get more calls from my Google Business Profile?",
      },
      {
        kind: "p",
        text: "Pick the most specific category, list every service in customer words, set true hours, add real photos, and ask every customer for a review. Most calls come from complete, active profiles \u2014 not from paying for ads.",
      },
      {
        kind: "p",
        text: "Is a Google Business Profile free?",
      },
      {
        kind: "p",
        text: "Yes, creating and managing a Google Business Profile is completely free. Google charges nothing for the listing, the call button, reviews, or posts \u2014 you only pay if you choose to run ads.",
      },
      {
        kind: "p",
        text: "How long does it take to rank higher on Google Maps?",
      },
      {
        kind: "p",
        text: "Small fixes like the right category and fresh photos can improve visibility within weeks, but lasting map-pack rankings take steady work: regular posts, new reviews, and accurate information over 2\u20133 months.",
      },
      {
        kind: "p",
        text: "Do I still need a website if I have a Google Business Profile?",
      },
      {
        kind: "p",
        text: "Yes. Your profile gets you found, but your website is where customers check your services, prices, and proof before they call or book. A profile without a good website sends customers to your competitors.",
      },
    ],
  },
  {
    slug: "do-businesses-still-need-websites-2026",
    title: "Do Small Businesses Still Need a Website in 2026?",
    description: "17% of small businesses still have no website in 2026, yet 81% of shoppers research online first. Here is the honest answer \u2014 and what to do next.",
    date: "November 28, 2026",
    published: "2026-11-28",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "17% of small businesses still have no website at all in 2026, according to a census that audited 91,904 small business websites \u2014 it also found 8.2% of the websites that do exist failed to load when tested.",
      },
      {
        kind: "p",
        text: "Meanwhile, 81% of shoppers research online before they buy, and 31% say they chose not to buy from a business simply because it had no website. So the question is no longer whether a website looks nice \u2014 it is whether customers can find you at all.",
      },
      {
        kind: "image",
        src: "/blog-images/do-businesses-still-need-websites-2026.jpg",
        alt: "A friendly small business owner outside a bright modern shopfront at dusk, holding a smartphone, a laptop beside them showing a clean business website with a booking button",
      },
      { kind: "h2", text: "Do small businesses still need a website in 2026?" },
      {
        kind: "p",
        text: "The short answer is yes \u2014 for most businesses. A website is the one place on the internet you actually own. Social media accounts can change their rules, shrink your reach, or suspend you overnight; your website stays yours, and it works while you sleep.",
      },
      {
        kind: "p",
        text: "The honest exception is narrow: at full capacity, with every job arriving through a closed referral network, and no plans to grow, you can survive without one. But the moment you want even one new customer, the website becomes the cheapest way to get found.",
      },
      {
        kind: "callout",
        text: "A website is the only place online that you own. Social media rents you attention \u2014 a website keeps it.",
      },
      { kind: "h2", text: "What changed in 2026: customers started asking AI" },
      {
        kind: "p",
        text: "2026 is the first year the reason for a website has changed: it is no longer mainly about looking credible, but about being readable by the machines your customers now ask for recommendations.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 research found 45% of consumers now use AI tools for local recommendations \u2014 up from just 6% a year earlier; 31% use ChatGPT and 23% Google's AI Mode. And here is the hard part: ChatGPT names just 1.2% of local business locations, Perplexity 7.4%, Gemini 11%, while Google's local 3-pack appears 35.9% of the time.",
      },
      {
        kind: "p",
        text: "AI tools answer by reading real web pages. With no website, there is nothing clear for them to read \u2014 no services, no prices, no area, no proof \u2014 so you simply do not appear in the answer. 97% of AI users double-check recommendations against real reviews, and 63% trust what these tools tell them.",
      },
      {
        kind: "image",
        src: "/blog-images/do-businesses-still-need-websites-2026-ai.jpg",
        alt: "A smiling woman speaking into her smartphone, asking a voice assistant for a nearby business",
      },
      {
        kind: "callout",
        text: "If AI cannot read your business, it cannot recommend it \u2014 and in 2026, 45% of customers ask AI first.",
      },
      { kind: "h2", text: "What does a business without a website actually lose?" },
      {
        kind: "p",
        text: "A business without a website does not just look behind the times \u2014 it loses real customers quietly, because they never call to tell you.",
      },
      {
        kind: "p",
        text: "First, it is invisible on Google: 83% of small businesses now have a website, so the ones without one get skipped past. Second, it has no home for its proof \u2014 no place where reviews, photos, prices, and services sit together for a customer deciding right now.",
      },
      {
        kind: "p",
        text: "Third, it cannot take a booking outside working hours. Customers message at night and on weekends \u2014 a booking button or simple form catches them; a phone number alone does not.",
      },
      {
        kind: "p",
        text: "Fourth, social media alone does not replace it: Instagram posts reach just 3.5% of followers on average, Facebook posts about 1.2%, and social posts are not indexed like web pages \u2014 so your prices, service area, and credentials stay invisible to search engines and AI.",
      },
      {
        kind: "p",
        text: "And the trust gap is real: 94% of first impressions are tied to website design, 83% of people judge a business's credibility within 20 seconds of visiting its website, and 87% have left a site at once because it did not look trustworthy. Businesses with websites grow roughly twice as fast.",
      },
      {
        kind: "callout",
        text: "31% of shoppers chose not to buy from a business simply because it had no website \u2014 a third of your market, gone quietly.",
      },
      {
        kind: "image",
        src: "/blog-images/do-businesses-still-need-websites-2026-trust.jpg",
        alt: "A friendly shopkeeper talking with a smiling customer at the counter of a small shop",
      },
      { kind: "h2", text: "Website vs social media only: what is the real difference?" },
      {
        kind: "list",
        items: [
          "Found on Google search: social media only \u2014 barely indexed; a real website \u2014 pages rank.",
          "Recommended by AI tools: social media only \u2014 almost never; a real website \u2014 AI can quote it.",
          "Book or enquire any time: social media only \u2014 only by DM, when you reply; a real website \u2014 24/7 booking.",
          "Prices and services listed: social media only \u2014 buried in old posts; a real website \u2014 clear, easy to find.",
          "Reach per post: social media only \u2014 about 3.5% on Instagram, about 1.2% on Facebook; a real website \u2014 every search, every day.",
        ],
      },
      {
        kind: "p",
        text: "The smart answer is not website or social media \u2014 it is both: the website is the home base, social media is how people discover you. Social brings the attention; the website turns it into a booking.",
      },
      {
        kind: "callout",
        text: "Social media brings the attention. Your website turns it into a booking.",
      },
      { kind: "h2", text: "What should your website do in 2026? The 5-point checklist" },
      {
        kind: "p",
        text: "A website only helps if it does its job \u2014 check these five points before you pay for one:",
      },
      {
        kind: "image",
        src: "/blog-images/do-businesses-still-need-websites-2026-booking.jpg",
        alt: "Hands holding a smartphone showing a booking confirmation with a green checkmark",
      },
      {
        kind: "list",
        items: [
          "Answer in seconds: what you do, where you work, and how to book or call \u2014 on the first screen of a phone, without scrolling.",
          "Load fast on a phone: the average small business site scores just 58 out of 100 on mobile speed, and most visitors leave a slow site before they ever see your work.",
          "Show real proof: real reviews and real photos of real work \u2014 stock photos and empty promises do not build trust; your own work does.",
          "Put a contact form or booking button on the homepage: only 28% of small business sites do this, so most sites make customers hunt for a way to reach them.",
          "Be readable by Google and AI: clear pages, honest service descriptions, and schema markup \u2014 only 70.5% of homepages have it \u2014 so search engines and AI tools can understand and recommend your business.",
        ],
      },
      {
        kind: "callout",
        text: "If a visitor cannot see what you do, where you work, and how to book within 5 seconds on their phone, your website is not working \u2014 no matter how pretty it is.",
      },
      { kind: "h2", text: "Who genuinely does not need a website?" },
      {
        kind: "p",
        text: "Be honest with yourself: you may not need a website yet if all three are true \u2014 fully booked for months, every new job from people you already know, and no plans to grow.",
      },
      {
        kind: "p",
        text: "Even then, a simple one-page website is cheap insurance: it protects your business name on Google, answers \"are you open, where are you, how do I book\", and collects your reviews in one place. The day you do want growth \u2014 a quiet month, a new service, a new town \u2014 you will already be found.",
      },
      {
        kind: "p",
        text: "Often the businesses that struggle are not the ones without a website, but the ones with a broken one: a site that fails to load, shows old prices, or hides the booking button. 9.3% of listed sites are broken or dead ends \u2014 if that is yours, fixing it matters more than redesigning it.",
      },
      {
        kind: "callout",
        text: "A broken website is worse than no website \u2014 it tells Google and customers that you are closed, even when you are open.",
      },
      { kind: "h2", text: "How much does a business website cost in 2026?" },
      {
        kind: "p",
        text: "Website costs range from under $100 for a do-it-yourself builder site to more than $100,000 for a large custom build. For a small business, the honest range sits far below the top end \u2014 the price depends on pages, booking, and features, not guesswork.",
      },
      {
        kind: "p",
        text: "The right way to find out is to see the design first. CRAFTLOGIC starts with a free homepage concept: you see exactly what your website would look like, then you get an exact, all-inclusive quote \u2014 no hidden costs. Read our full 2026 price guide on the blog (https://craftlogic.live/blog/how-much-does-a-business-website-cost-in-2026) for the real ranges before you pay anything.",
      },
      { kind: "h2", text: "Get found before your competitors are" },
      {
        kind: "p",
        text: "In 2026, a business without a website is not just behind the curve \u2014 it is invisible to most potential customers: 81% research online first, 45% now ask AI, and a third will skip you entirely if there is nothing to find.",
      },
      {
        kind: "p",
        text: "The good news: the fix is simple and the gap is still wide open \u2014 17% of your competitors have no website at all, and many of the rest have one that is slow, broken, or impossible to book through. A fast, clear website puts you ahead of both groups.",
      },
      {
        kind: "p",
        text: "Claim your Free Homepage Preview today at craftlogic.live (https://craftlogic.live) \u2014 see your new homepage before you pay anything \u2014 or reach out via info@craftlogic.live. Your customers are already searching. Make sure they find you.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Do I need a website if I already have Instagram and Facebook?",
      },
      {
        kind: "p",
        text: "Yes. Social posts reach only about 3.5% of followers on Instagram and 1.2% on Facebook, and they are not indexed by Google or read by AI tools. A website is the home base that turns social attention into bookings.",
      },
      {
        kind: "p",
        text: "How much does a small business website cost in 2026?",
      },
      {
        kind: "p",
        text: "Costs range from under $100 for a do-it-yourself site to $100,000+ for large custom builds, with most small business sites far below the top end. The price depends on pages, booking features, and design \u2014 CRAFTLOGIC shows you a free homepage concept first, then gives an exact, all-inclusive quote.",
      },
      {
        kind: "p",
        text: "Can customers find my business on Google without a website?",
      },
      {
        kind: "p",
        text: "A Google Business Profile helps you appear on Maps, but without a website there is nowhere for customers to check your services, prices, and proof before they call. A profile plus a good website together win far more calls than a profile alone.",
      },
      {
        kind: "p",
        text: "Will AI tools like ChatGPT recommend my business if I have no website?",
      },
      {
        kind: "p",
        text: "Almost certainly not. ChatGPT names just 1.2% of local business locations, and it answers by reading real web pages. Without a clear website, there is nothing for it to quote \u2014 so your business stays out of the answer entirely.",
      },
    ],
  },
  {
    slug: "does-your-business-need-an-app",
    title: "Does Your Business Need a Mobile App in 2026?",
    description: "85% of shoppers prefer apps over mobile websites \u2014 but most small businesses don't need one yet. Learn when an app pays off and what it really costs.",
    date: "November 29, 2026",
    published: "2026-11-29",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "85% of mobile shoppers say they prefer an app over a mobile website. That number is real \u2014 and it is also why many small businesses pay for an app they did not need yet.",
      },
      {
        kind: "p",
        text: "Your customers live on their phones \u2014 about 3.6 hours a day inside apps \u2014 and mobile drives 60% of all online shopping. The question is not whether apps matter. It is whether your business needs one now, or whether a great website does the job better for far less money.",
      },
      {
        kind: "p",
        text: "Here is the honest answer \u2014 2026 numbers, real costs, and a 5-question test.",
      },
      {
        kind: "image",
        src: "/blog-images/does-your-business-need-an-app.jpg",
        alt: "A smartphone showing a mobile app home screen with app icons, next to a laptop showing a business website with a booking button",
      },
      {
        kind: "callout",
        text: "A website finds new customers. An app keeps the ones you already have. Most small businesses need the first job done before they pay for the second.",
      },
      { kind: "h2", text: "What Does an App Do That a Website Can't?" },
      {
        kind: "p",
        text: "A website can do almost everything an app can \u2014 but an app does a few things better, and for some businesses those few things matter.",
      },
      {
        kind: "p",
        text: "It lives on the home screen. Your icon sits next to WhatsApp. One tap and the customer is inside your business \u2014 no search, no typing.",
      },
      {
        kind: "p",
        text: "It sends push notifications. A reminder about an empty slot or a Friday offer lands straight on the phone. Push opens about 90% of the time; email about 20%.",
      },
      {
        kind: "p",
        text: "It uses the phone itself. Saved logins, one-tap checkout, camera scanning, GPS, and Face ID all feel instant inside an app.",
      },
      {
        kind: "p",
        text: "It remembers everything. Last order, favourite service, loyalty points, card \u2014 all saved. Reordering takes seconds.",
      },
      {
        kind: "p",
        text: "For a business with weekly regulars, that speed is real money.",
      },
      { kind: "h2", text: "Mobile App vs Mobile Website: What the 2026 Numbers Say" },
      {
        kind: "p",
        text: "Here is the comparison owners actually need \u2014 including the part app sellers leave out.",
      },
      {
        kind: "list",
        items: [
          "Conversion rate: mobile app \u2014 about 3.5% (up to 6% for loyal users); mobile website \u2014 about 2%.",
          "Cart abandonment: mobile app \u2014 about 20%; mobile website \u2014 about 80%.",
          "How new customers find you: mobile app \u2014 app store only, they must know your name; mobile website \u2014 Google, they find you by what they need.",
          "Cost to build: mobile app \u2014 $20,000\u2013$80,000+; mobile website \u2014 a few hundred to a few thousand dollars, once.",
          "Yearly running cost: mobile app \u2014 15\u201320% of build cost + store fees; mobile website \u2014 domain + hosting, under $200 a year.",
          "Customer retention: mobile app \u2014 only 4% still active after 30 days; mobile website \u2014 no install, every visit is one tap away.",
        ],
      },
      {
        kind: "p",
        text: "Sources: Sensor Tower 2026, Criteo, MobiLoud, UXCam, Clutch.",
      },
      {
        kind: "p",
        text: "The headline numbers hide one big truth: app users are already your best customers. They were loyal before they downloaded it, so of course they buy more. That is selection bias, not magic.",
      },
      {
        kind: "p",
        text: "And a second number nobody quotes in a sales pitch: about 70\u201390% of first purchases still start on the mobile web. A stranger will not install your app \u2014 they will Google you, open your website, and decide in seconds.",
      },
      {
        kind: "callout",
        text: "Apps win on loyalty. Websites win on discovery. A business with no website has no way for strangers to find it \u2014 and strangers are where growth comes from.",
      },
      { kind: "h2", text: "Does Your Business Need an App? Ask These 5 Questions" },
      {
        kind: "p",
        text: "Three or more \"yes\" answers mean an app is worth a serious look. Two or fewer mean a website comes first.",
      },
      {
        kind: "list",
        items: [
          "Do your customers come back every week? A coffee shop, gym, or salon sees the same faces weekly. A wedding planner or law firm does not.",
          "Do they book or order the same thing again and again? Repeat orders are what apps are built for.",
          "Would a reminder bring them back? If a nudge about an empty slot would fill your calendar, push notifications pay for themselves.",
          "Would loyalty points or rewards change their behaviour? App loyalty programmes complete 2\u20133x more often than paper stamp cards \u2014 progress is always visible.",
          "Does the job need the phone itself \u2014 camera, GPS, or offline use? Delivery tracking, scanning, and offline menus are app strengths.",
        ],
      },
      {
        kind: "p",
        text: "A restaurant with daily regulars can answer yes to four of these. A contractor who visits a home twice a year answers yes to none.",
      },
      {
        kind: "callout",
        text: "If you answered yes fewer than 3 times, do not build an app yet. Fix your website first \u2014 it is where every new customer meets you.",
      },
      { kind: "h2", text: "How Much Does a Mobile App Cost in 2026?" },
      {
        kind: "p",
        text: "This is where most owners get a surprise. A custom app is not a website with a different shape \u2014 it is a second product with its own price tag.",
      },
      {
        kind: "p",
        text: "The build. Clutch puts the average mobile app project at $90,780 across an 11-month build. A simpler app for a small business usually lands between $20,000 and $80,000, depending on features like booking and payments.",
      },
      {
        kind: "p",
        text: "The stores. Apple charges $99 a year for a developer account, and both stores take a cut of digital sales inside the app.",
      },
      {
        kind: "p",
        text: "The maintenance. Budget 15\u201320% of the build cost every year for updates and bug fixes. An app that is never updated breaks \u2014 and almost half of all installs are uninstalled within 30 days.",
      },
      {
        kind: "p",
        text: "The marketing. Nobody browses an app store looking for a local salon. You must send your own customers to the store page yourself.",
      },
      {
        kind: "p",
        text: "Compare that with a professional website: a one-time build in the hundreds-to-thousands range, plus a small yearly cost for domain and hosting. It works on every phone, needs no install, and Google sends you new customers free.",
      },
      {
        kind: "callout",
        text: "The build price is never the full price. Stores, maintenance, and updates cost real money every year \u2014 ask for the full number before you agree to anything.",
      },
      { kind: "h2", text: "Which Businesses Benefit Most From an App?" },
      {
        kind: "p",
        text: "An app pays off fastest where customers return often:",
      },
      {
        kind: "list",
        items: [
          "Restaurants and cafes: app orders carry 20\u201330% higher values, and 30\u201350% of orders come via the app within six months.",
          "Salons and med spas: push reminders cut no-shows by 40\u201360%.",
          "Retail and online shops: app users show about 2x higher lifetime value.",
          "Gyms and fitness studios: class bookings and memberships live naturally inside an app.",
          "Delivery businesses: saved addresses and one-tap reordering remove the friction that loses orders.",
        ],
      },
      {
        kind: "p",
        text: "If your business is on this list, an app may be your next step.",
      },
      { kind: "h2", text: "The Smart Order: Website First, App Second" },
      {
        kind: "p",
        text: "Businesses that win with apps almost always follow the same order.",
      },
      {
        kind: "p",
        text: "Step 1: Build the website. It is how strangers find you on Google, check prices, see your real work, and contact you \u2014 no install, no friction. AI tools like ChatGPT read it too when they recommend a business.",
      },
      {
        kind: "p",
        text: "Step 2: Grow repeat customers. Once people keep coming back, you have an audience worth an app.",
      },
      {
        kind: "p",
        text: "Step 3: Add the app for your regulars. Now the app has a job: faster reordering, loyalty rewards, and reminders.",
      },
      {
        kind: "p",
        text: "There is also a middle step many owners miss: an installable website. A modern website can offer an \"add to home screen\" button, just like an app. Only about 9% of websites offer this today, so even this small step puts you ahead.",
      },
      {
        kind: "p",
        text: "CRAFTLOGIC builds both sides of this order \u2014 fast, professional websites first, and mobile apps when the business is ready. See our work at craftlogic.live/work (https://craftlogic.live/work) and our services at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      {
        kind: "callout",
        text: "Win discovery on the web first. Then give the customers who keep coming back an app. That order saves money \u2014 and it works.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "An app is a powerful tool for the right business at the right time \u2014 not a starting point. Start with the website that brings strangers to your door, grow the regulars, and build the app when they are ready.",
      },
      {
        kind: "p",
        text: "Want to see what your website could look like first? Claim a Free Homepage Preview at craftlogic.live (https://craftlogic.live) or reach out at info@craftlogic.live. See your real design before you pay anything \u2014 with an exact, all-inclusive quote and no hidden costs.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Does my small business need an app in 2026?",
      },
      {
        kind: "p",
        text: "Most small businesses do not \u2014 not yet. If your customers visit weekly, book or order repeatedly, and would return for reminders and rewards, an app can pay off. If customers find you once and rarely return, a fast professional website brings far more value for far less money.",
      },
      {
        kind: "p",
        text: "How much does a mobile app cost for a small business?",
      },
      {
        kind: "p",
        text: "A simpler custom app usually costs $20,000\u2013$80,000 to build, with 15\u201320% of that amount every year for maintenance, plus store fees. The average app project across all sizes is about $90,780 (Clutch). A professional website, by comparison, typically costs far less, as a one-time build.",
      },
      {
        kind: "p",
        text: "Is a mobile app better than a website?",
      },
      {
        kind: "p",
        text: "It depends on the job. Apps convert better and keep loyal customers longer, with about 3.5% conversion versus 2% on mobile web. But websites win on discovery \u2014 strangers find you on Google with no install \u2014 and 70\u201390% of first purchases still start on the web.",
      },
      {
        kind: "p",
        text: "What is the cheapest way to get an app-like experience?",
      },
      {
        kind: "p",
        text: "Build an installable website first. A modern website can offer an \"add to home screen\" button with an icon and fast loading, just like an app, with no app store and no install wall. Only about 9% of websites offer this today, so it already sets you apart.",
      },
    ],
  },
  {
    slug: "website-traffic-but-no-leads",
    title: "Why Your Website Gets Traffic but No Leads in 2026",
    description: "Your website gets visitors but no enquiries? Find out if the problem is traffic, conversion or slow follow-up \u2014 then fix it with 7 quick checks today.",
    date: "December 1, 2026",
    published: "2026-12-01",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "53% of mobile visitors leave a page that takes longer than 3 seconds to load. Yet the visits still show up in your analytics \u2014 so the website looks busy while the phone stays silent.",
      },
      {
        kind: "p",
        text: "That gap is the most common complaint we hear from business owners: \"People visit my website, but nobody calls.\" The good news is that the cause is almost always one of three things \u2014 and each one has a different fix.",
      },
      {
        kind: "image",
        src: "/blog-images/website-traffic-but-no-leads.jpg",
        alt: "A laptop on a desk showing a website traffic analytics dashboard with charts and a world map",
      },
      { kind: "h2", text: "How Do I Know Why My Website Isn't Getting Leads?" },
      {
        kind: "p",
        text: "Before you change anything \u2014 or pay for a redesign or more ads \u2014 pull three numbers for the last 90 days. Rough counts are fine.",
      },
      {
        kind: "list",
        items: [
          "Visitors: how many people came to the site? Google Analytics, your website builder's dashboard, or your hosting provider can tell you.",
          "Enquiries: how many calls, forms, and emails came from the website?",
          "Customers: how many of those enquiries became paying work?",
        ],
      },
      {
        kind: "p",
        text: "Now match what you see to the table below. Most owners guess they have a traffic problem \u2014 but the trouble is often further down, in conversion or follow-up.",
      },
      {
        kind: "list",
        items: [
          "Very few visitors: Traffic \u2014 Search visibility, Google Business Profile.",
          "Plenty of visitors, few enquiries: Conversion \u2014 The offer, the next step, speed, the form.",
          "Decent enquiries, few customers: Follow-up \u2014 Reply speed, who owns the reply.",
          "You cannot answer one of the three: Tracking \u2014 Basic tracking, before anything else.",
        ],
      },
      {
        kind: "callout",
        text: "Pull the 3 numbers first \u2014 visitors, enquiries, customers. Fix the stage that is actually broken, not the one you guess is broken.",
      },
      { kind: "h2", text: "Problem 1: The Wrong People Are Finding You" },
      {
        kind: "p",
        text: "A website can double its visits and still bring zero customers \u2014 if the visitors were never going to buy. Blog posts that rank for DIY questions, searches from far outside your area, and visitors looking for free help all count as traffic, but none of them will ever call you.",
      },
      {
        kind: "p",
        text: "Check it in Google Search Console, which is free. Look at the searches, pages, countries, and devices behind your visits. If most visits land on blog posts, come from another city, or ask \"how to do it yourself\", you have a traffic-quality problem, not a website problem.",
      },
      {
        kind: "p",
        text: "Fix it with three moves. Give each main service its own page, named in the words customers actually type \u2014 \"emergency plumber in Manchester\" gets found; \"Our Solutions\" does not. Keep your Google Business Profile active and complete, because for many local businesses it brings more calls than the website itself. And write service pages for buyers, not browsers.",
      },
      {
        kind: "callout",
        text: "Traffic is only good traffic if the visitor could become your customer. A hundred local buyers beat ten thousand distant readers.",
      },
      { kind: "h2", text: "Problem 2: Visitors Leave Without Getting in Touch" },
      {
        kind: "p",
        text: "This is where most small business websites fall down \u2014 and it is usually fixable without starting over. People decide in seconds. Research by the Nielsen Norman Group found users often leave web pages in 10 to 20 seconds, so your value must be clear within about 10 seconds.",
      },
      { kind: "h2", text: "Does your first screen say what you do \u2014 and where?" },
      {
        kind: "p",
        text: "Picture a visitor on a phone, giving your site a few seconds. The first screen must say what you do, who it is for, and where you work \u2014 then put one button directly underneath. A clever slogan is not a substitute.",
      },
      { kind: "h2", text: "Is the next step obvious \u2014 and easy on a phone?" },
      {
        kind: "p",
        text: "Pick one primary action: book a call, request an appointment, or get a quote. Put it in the header, repeat it after every major section, and use the same words everywhere. If a customer has to scroll to find how to contact you, you have already lost some of them.",
      },
      { kind: "h2", text: "Is the page fast \u2014 and is there proof?" },
      {
        kind: "p",
        text: "Google's research found 53% of mobile visitors leave a page that takes longer than 3 seconds to load. Oversized images and too many plugins are the usual culprits. And visitors want evidence before they act: in a Stanford study, the design and look of a website was the most common factor in how people judged its credibility (46.1% of comments), while BrightLocal's 2026 survey found 97% of consumers read reviews before choosing a local business. Put real reviews, real photos of real work, and prices near every call to action.",
      },
      { kind: "h2", text: "Does your form actually work?" },
      {
        kind: "p",
        text: "Submit your own contact form today. Forms break after plugin updates, send to inboxes nobody checks, or ask for so much information that visitors give up. A form that lands in spam is a lost customer you never knew about.",
      },
      {
        kind: "callout",
        text: "Open your homepage on your phone. If you cannot tell what the business does \u2014 and tap to contact it \u2014 in 5 seconds, fix that before anything else.",
      },
      {
        kind: "callout",
        text: "One clear next step, repeated everywhere, beats five clever buttons that pull visitors in different directions.",
      },
      { kind: "h2", text: "Problem 3: The Enquiries Arrive \u2014 but the Reply Is Too Slow" },
      {
        kind: "p",
        text: "Sometimes the website is doing its job and the business is not. The enquiry comes in, sits in an inbox overnight, and by the time someone replies the customer has already called the next business on Google.",
      },
      {
        kind: "p",
        text: "Research published in the Harvard Business Review found firms that responded within an hour were nearly seven times as likely to qualify the lead as those that responded an hour later. Speed of reply is a sales skill, not a website feature \u2014 but your website can help: instant confirmation, a booking link instead of a form, and a chatbot that answers outside working hours.",
      },
      {
        kind: "p",
        text: "Give one person ownership of every enquiry, with a named backup. Check the inbox twice a day at fixed times. And count it: if enquiries arrive but customers do not follow, the fix is in your process, not your pages.",
      },
      {
        kind: "callout",
        text: "Reply within the hour. Firms that respond within an hour are nearly 7x as likely to qualify the lead (Harvard Business Review).",
      },
      { kind: "h2", text: "The 15-Minute Check You Can Run on Your Website Today" },
      {
        kind: "list",
        items: [
          "Open your homepage on your phone. Can you tell what you do and who it is for in 5 seconds?",
          "Count the taps it takes to reach your contact form or booking page. More than 2 is too many.",
          "Submit your own form \u2014 and confirm the message arrives.",
          "Check your analytics for the pages with the most visits. Are they service pages, or blog posts from far away?",
          "Find your best review. Is it visible near a call to action?",
          "Run your homepage through PageSpeed Insights. Does it load in under 3 seconds on mobile?",
          "Check who replies to enquiries \u2014 and how fast.",
        ],
      },
      {
        kind: "p",
        text: "If you find three or more problems, fixing them one by one still costs less than a full redesign \u2014 but if the site is slow, hard to update, and no longer reflects your business, a rebuild is usually cheaper than patching it again and again.",
      },
      { kind: "h2", text: "What Should I Fix First on My Website?" },
      {
        kind: "p",
        text: "Work in this order: tracking, traffic, conversion, follow-up. Without tracking you are guessing. Without the right traffic, a better page cannot help. Without a clear next step, visitors leave. And without a fast reply, even good enquiries go cold.",
      },
      {
        kind: "p",
        text: "That is also how we build at CRAFTLOGIC: every website we ship starts from the same question \u2014 what must a visitor do in the first 10 seconds? You can see the approach in our portfolio at craftlogic.live/work (https://craftlogic.live/work) and the full list of services at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      {
        kind: "p",
        text: "If your website gets visitors but no enquiries, do not guess at the fix. Claim a Free Homepage Preview at craftlogic.live (https://craftlogic.live) \u2014 we will show you exactly what your homepage should say and where the leads are leaking, before you pay anything. Or write to info@craftlogic.live. The preview is free, and the diagnosis takes 15 minutes of your time.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How many leads should a small business website bring?",
      },
      {
        kind: "p",
        text: "Across more than 41,000 pages, Unbounce's 2024 benchmark puts the median landing page conversion rate at 6.6%. That means roughly 6\u20137 enquiries per 100 visitors is normal. If yours is under 1\u20132%, something in the chain is broken \u2014 usually the first screen, the form, or the speed.",
      },
      {
        kind: "p",
        text: "Why does my website get traffic but no calls?",
      },
      {
        kind: "p",
        text: "Usually one of three reasons: the visitors were never going to buy (wrong traffic), the page never tells them what to do next (weak conversion), or the enquiries arrive but the reply is slow. Check the three numbers \u2014 visitors, enquiries, customers \u2014 to see which stage is leaking.",
      },
      {
        kind: "p",
        text: "How fast should I reply to a website enquiry?",
      },
      {
        kind: "p",
        text: "Within the hour. Research published in the Harvard Business Review found firms that responded within an hour were nearly seven times as likely to qualify the lead as those that waited longer. Set a named owner for every enquiry and check the inbox twice a day.",
      },
      {
        kind: "p",
        text: "Is a website redesign the fix for no leads?",
      },
      {
        kind: "p",
        text: "Only if three or more problems show up at once \u2014 slow pages, a weak headline, a buried call to action, and a broken form. Fix the headline, the button, the form, and the speed first; those four fixes cost little and recover most lost leads. A redesign makes sense when the site is hard to update and no longer reflects the business.",
      },
    ],
  },
  {
    slug: "how-long-build-a-website-2026",
    title: "How Long Does It Take to Build a Website in 2026?",
    description: "How long does a website take to build in 2026? A simple business site takes 1\u20132 weeks; a custom site 4\u20138 weeks. See the timeline and what slows it down.",
    date: "December 3, 2026",
    published: "2026-12-03",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Ask ten web designers how long a website takes to build and you will get ten different answers \u2014 from 3 days to 6 months. Every one of them can be right, because \"a website\" is not one thing. A one-page site for a salon and an online store with 200 products are both websites, but they are not the same job.",
      },
      {
        kind: "p",
        text: "In 2026, a simple business website usually takes 1\u20132 weeks with a professional. A full custom business site takes 4\u20138 weeks. A store or a web app can take 3\u20136 months. The real question is not how long websites take \u2014 it is how long your website will take, and what you can do to make it faster.",
      },
      {
        kind: "image",
        src: "/blog-images/how-long-build-a-website-2026.jpg",
        alt: "A modern laptop on a clean desk showing a website design in progress on screen, navy blue and teal accents, no people",
      },
      {
        kind: "callout",
        text: "A website with 5 pages and ready content can go live in 1\u20132 weeks. A website with no content can take months \u2014 same designer, same price.",
      },
      { kind: "h2", text: "How Long Does It Take to Build a Website in 2026? The Short Answer" },
      {
        kind: "p",
        text: "The fastest honest answer is a range, not a single number. Published 2026 guides from Elementor, Bluehost and We.inc all agree on the same rough picture: a template or AI builder can put a simple site live in hours, a freelance designer usually needs 4\u201312 weeks, and custom development commonly runs 3\u20136 months or more.",
      },
      {
        kind: "p",
        text: "Here is the timeline by type of website:",
      },
      {
        kind: "list",
        items: [
          "One-page site or landing page \u2014 DIY: a few hours to 2 days; with a professional: 1\u20132 weeks.",
          "Small business site (5\u20138 pages) \u2014 DIY: 1\u20132 weeks; with a professional: 3\u20138 weeks.",
          "Online store (under 50 products) \u2014 DIY: 2\u20135 days; with a professional: 4\u201310 weeks.",
          "Site with bookings or memberships \u2014 DIY: 2\u20137 days; with a professional: 6\u201312 weeks.",
          "Custom web app \u2014 DIY: not usually DIY; with a professional: 3\u20136+ months.",
        ],
      },
      {
        kind: "p",
        text: "These are planning ranges, not promises. Your project depends on three things: how many pages and features you need, whether your content is ready, and how fast decisions get made.",
      },
      { kind: "h2", text: "Where the Weeks Actually Go: The 6 Stages of Building a Website" },
      {
        kind: "p",
        text: "A website project is a chain of stages, and each one depends on the last. This is what a typical 10-page site for a local service business looks like, stage by stage.",
      },
      { kind: "h2", text: "1. Planning and discovery (2\u20135 days)" },
      {
        kind: "p",
        text: "This is where the job of the website is decided: who it is for, which pages it needs, and what a visitor should do on it. You answer questions, share examples you like, and agree on the page list.",
      },
      { kind: "h2", text: "2. Content (1\u20133 weeks)" },
      {
        kind: "p",
        text: "Content means your text, photos, prices, reviews and logo \u2014 and this stage usually takes the longest. Most owners underestimate it. Writing honest, clear text about your own business is harder than it looks, and good photos take time to gather. Content is the number one reason website projects stall.",
      },
      {
        kind: "callout",
        text: "Content is the #1 delay \u2014 gather your text, photos and prices BEFORE the build starts, not during it.",
      },
      { kind: "h2", text: "3. Design (1\u20132 weeks)" },
      {
        kind: "p",
        text: "The designer turns the plan into how the site actually looks: the homepage first, then the inner pages. You review it and give feedback. One combined round of feedback per stage keeps this fast; five small rounds of \"one more change\" slow it down.",
      },
      { kind: "h2", text: "4. Development and build (1\u20134 weeks)" },
      {
        kind: "p",
        text: "The approved design is built into a working website: pages, forms, mobile layouts, booking or payment tools, and basic search setup (SEO \u2014 the work that helps Google find and rank your site). This is the stage most people picture, but it is usually less than half of the total time.",
      },
      { kind: "h2", text: "5. Testing (3\u20137 days)" },
      {
        kind: "p",
        text: "Every page is checked on phones and computers, every form is tested, and speed is measured. Google's own data shows 53% of visitors leave a mobile page that takes more than 3 seconds to load \u2014 so this stage protects your money, not just your design.",
      },
      { kind: "h2", text: "6. Launch (1 day)" },
      {
        kind: "p",
        text: "The site goes live: the domain is connected, the security certificate is switched on, and analytics are checked. One day of work, but only if everything before it is finished.",
      },
      { kind: "h2", text: "What Slows a Website Down Most? 3 Common Delays" },
      {
        kind: "p",
        text: "Most websites are not late because the designer is slow. They are late because of three things owners control.",
      },
      { kind: "h2", text: "1. Content is not ready" },
      {
        kind: "p",
        text: "This is the biggest delay of all. If the text and photos arrive two weeks late, the launch moves two weeks late. No designer can build pages from empty files.",
      },
      { kind: "h2", text: "2. Slow feedback and too many decision-makers" },
      {
        kind: "p",
        text: "A design sent on Monday and answered on Friday costs a week. When four people must approve every page, each round takes days. One decision-maker, one answer per round, is the fastest way to launch.",
      },
      { kind: "h2", text: "3. Scope creep \u2014 adding things mid-build" },
      {
        kind: "p",
        text: "Halfway through the build, someone says \"can we add a shop too?\" or \"let's add six more pages\". Every addition restarts design and testing for that part. Write new ideas down for version 2 instead.",
      },
      {
        kind: "callout",
        text: "One decision-maker + one feedback round per stage = the fastest launch. Never add new pages in the middle of a build \u2014 save them for version 2.",
      },
      { kind: "h2", text: "How to Get Your Website Live Faster: A 7-Step Checklist" },
      {
        kind: "p",
        text: "You can cut weeks off your timeline before the build even starts. Do these seven things first:",
      },
      {
        kind: "list",
        items: [
          "Write your text now. One short paragraph per service, your prices, your location and opening hours.",
          "Collect your photos. Real photos of your work, your shop and your team beat stock photos every time.",
          "Gather your reviews. Copy your best Google reviews \u2014 they go on the site and build trust.",
          "Pick one decision-maker. One person gives feedback, so nothing waits for a committee.",
          "Agree the page list in writing. Home, services, about, proof, contact \u2014 and nothing extra until version 2.",
          "Have your domain and logins ready. The designer needs access to your domain and hosting to launch.",
          "Book one feedback slot per week. A fixed 30-minute slot keeps every stage moving.",
        ],
      },
      {
        kind: "callout",
        text: "The launch date is set by your content, not by your designer. Prepare first, build second.",
      },
      { kind: "h2", text: "DIY or Hire a Professional? What the Extra Weeks Buy You" },
      {
        kind: "p",
        text: "A website builder can put a simple site live in a weekend \u2014 and for a very small, simple business, that can be enough. But the time you save is time you spend yourself: writing, designing and fixing mobile layouts. And a template site still needs your content, your photos and your decisions.",
      },
      {
        kind: "p",
        text: "A professional takes longer because the work is bigger: strategy, custom design around your brand, clear copy, search setup, speed testing and a site that works properly on phones. The extra weeks buy you a website that brings customers, not just a website that exists. That is the difference between a site that is live and a site that works.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we start with a Free Homepage Preview \u2014 you see the design of your homepage before you commit to anything. That removes the biggest delay of all: waiting to decide. See our work at craftlogic.live/work (https://craftlogic.live/work) and our services at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "A small business website takes 3\u20138 weeks with a professional, a one-page site takes 1\u20132 weeks, and a store or custom app takes 3\u20136 months. The number that matters most is not the designer's speed \u2014 it is how ready your content is and how fast decisions get made. Prepare your text, photos and page list first, and your website can be live in weeks instead of months.",
      },
      {
        kind: "p",
        text: "Want to see how fast your website could be? Claim your Free Homepage Preview at craftlogic.live (https://craftlogic.live) or email info@craftlogic.live \u2014 see the design before you pay anything.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How long does it take to build a small business website in 2026?",
      },
      {
        kind: "p",
        text: "A typical small business website with 5\u20138 pages takes 3\u20138 weeks with a professional designer. A one-page site can be live in 1\u20132 weeks, while a store with bookings or payments usually takes 6\u201312 weeks.",
      },
      {
        kind: "p",
        text: "Can a website be built in one day?",
      },
      {
        kind: "p",
        text: "A simple one-page website can go live in a day if all the text, photos and prices are ready in advance. A full business website cannot be done well in a day, because design, testing and search setup all take real time.",
      },
      {
        kind: "p",
        text: "Why do some websites take 6 months to build?",
      },
      {
        kind: "p",
        text: "Custom websites with online stores, memberships, booking systems or special integrations take 3\u20136 months or more. The extra time goes to planning business rules, building custom features, testing and fixing edge cases before launch.",
      },
      {
        kind: "p",
        text: "What should I prepare before hiring a web designer?",
      },
      {
        kind: "p",
        text: "Prepare your service descriptions, prices, real photos, best customer reviews, logo and domain login. Having this ready before the build starts is the single fastest way to get your website live on time.",
      },
    ],
  },
  {
    slug: "qr-ordering-website-for-restaurants",
    title: "How a QR Ordering Website Works for Restaurants",
    description: "How does a QR ordering website work? Customers scan, order and pay from their phone \u2014 no app download. See what a restaurant QR system needs in 2026.",
    date: "December 5, 2026",
    published: "2026-12-05",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A customer sits down at a table, points their phone at a small QR code, and orders dinner in under a minute. No app to download. No waiting for a waiter to bring a paper menu. No waving for the bill. That is what a QR ordering website does \u2014 and it is exactly what we built with ZAIQA, a full restaurant ordering system that runs entirely in the browser.",
      },
      {
        kind: "p",
        text: "ZAIQA is not a concept sketch. It is a working demo: a customer menu, a cart, live order tracking, a kitchen display, a counter screen, payment, tips, split bills, feedback, and even games to play while the food is cooking. This post walks through every part of it \u2014 what it does, how it works, and why each piece matters for a real restaurant.",
      },
      {
        kind: "image",
        src: "/blog-images/qr-ordering-website-for-restaurants.jpg",
        alt: "A smartphone on a restaurant table showing a food menu, next to a QR code stand, no people",
      },
      {
        kind: "callout",
        text: "A QR ordering website is not an app. The customer scans, orders and pays from their phone's browser \u2014 nothing to install, nothing to update.",
      },
      { kind: "h2", text: "How Does QR Ordering Actually Work?" },
      {
        kind: "p",
        text: "It starts with a small stand on the table. Each table has its own QR code, so the system always knows where the order belongs. The customer scans it with their normal phone camera \u2014 no special app \u2014 and the menu opens straight away, with photos and prices for every dish.",
      },
      {
        kind: "list",
        items: [
          "Scan the QR code on the table \u2014 the menu opens in the phone's browser.",
          "Browse the menu \u2014 real dish photos, prices, and spice levels (Halki, Normal, Tez).",
          "Add dishes to the cart and tap \"Order Karo\" \u2014 no payment yet for dine-in.",
          "The order appears on the kitchen display instantly, with the table number.",
          "Track the order live: received, preparing, ready, served.",
          "Eat first, then pay the bill from the same phone.",
        ],
      },
      {
        kind: "p",
        text: "Takeaway and delivery work the other way round: the customer pays first, then the kitchen starts cooking. Dine-in is eat first, pay later \u2014 because nobody wants to pay before they have tasted the food.",
      },
      { kind: "h2", text: "What Happens in the Kitchen?" },
      {
        kind: "p",
        text: "Every order lands on a live kitchen display the moment the customer taps \"Order Karo\". The kitchen sees the table number, the dishes, and any special instructions \u2014 and the system even announces each new order out loud, naming its table, so nobody has to keep staring at a screen. Each cooking station has a timer, and if a dish takes longer than about five minutes, the timer turns red and the kitchen gets an error notification.",
      },
      {
        kind: "p",
        text: "The kitchen controls the whole flow with two buttons: \"Ready Karo\" when the dish is cooked, and \"Serve Karo\" when it reaches the table. Those two taps drive the tracking screen on the customer's phone. And if a customer cancels while the order is still being prepared, the kitchen display shows a big red \"ORDER CANCELLED \u2014 do not make this order\" warning, so no food is wasted.",
      },
      {
        kind: "callout",
        text: "The kitchen display is the heart of the system. If the kitchen cannot see the order clearly, the whole system fails \u2014 so it shows table, dishes, instructions and timers in one glance.",
      },
      { kind: "h2", text: "Eat First, Pay Later \u2014 Why the Order of Steps Matters" },
      {
        kind: "p",
        text: "Most ordering apps ask for payment first. For a restaurant table, that feels wrong \u2014 the customer has not eaten anything yet. So ZAIQA flips it: dine-in customers order, eat, and only then see the \"Pay Bill\" button. The bill appears only on the payment page, never before, so the customer enjoys the meal without a price tag sitting on the screen.",
      },
      {
        kind: "p",
        text: "Payment itself is simple and honest. The payment page shows the restaurant's number and QR code together, and the customer pays from their own JazzCash, Easypaisa or banking app. Then they tap \"Payment Done\" and show the payment screenshot at the counter. There is no upload and no transaction ID to type \u2014 the counter verifies it in person.",
      },
      { kind: "h2", text: "What Does the Customer Do While Waiting?" },
      {
        kind: "p",
        text: "Waiting is the most boring part of eating out \u2014 and the easiest part to fix. While the food is cooking, the tracking page shows a live timeline of the order, a \"Call Waiter\" button right at the top, and three games to play: Perfect Stop, a hard timing challenge; Racing 3D, a fast driving game; and Chess, against the computer or another table. Winning a game earns 10% or 20% off the bill.",
      },
      {
        kind: "image",
        src: "/blog-images/qr-ordering-tracking-screen.jpg",
        alt: "A smartphone showing a live order tracking timeline with a racing game, next to a plate of food, no people",
      },
      {
        kind: "p",
        text: "The customer can also change tables from the tracking page \u2014 pick a new table number and the kitchen sees it within two seconds. And if something is wrong with the order, they can cancel it from the same page while it is still being prepared. Everything the customer might need is on one screen, not hidden in menus.",
      },
      { kind: "h2", text: "Payment, Tip, Split Bill and Feedback" },
      {
        kind: "p",
        text: "The payment page is where the money details live \u2014 and only there. The customer can add a tip (Rs 0, 50, 100, 200, or a custom amount), split the bill between up to four people, and use reward points earned from earlier visits for a discount. The final bill, with everything included, appears on this one page.",
      },
      {
        kind: "p",
        text: "After the meal, the customer can leave feedback \u2014 stars, a name and a short comment \u2014 and it appears on the restaurant's homepage for future customers to see. Real reviews from real meals are the strongest advertising a restaurant has, and this system collects them at exactly the right moment: right after a good meal.",
      },
      { kind: "h2", text: "Paper Menu vs QR Ordering" },
      {
        kind: "list",
        items: [
          "Ordering \u2014 Paper menu: wait for a waiter, then wait again. QR ordering: scan and order in under a minute.",
          "Menu changes \u2014 Paper menu: reprint the whole menu. QR ordering: no printing at all.",
          "Kitchen \u2014 Paper menu: shouted orders, paper slips. QR ordering: live display with table and timers.",
          "Waiting \u2014 Paper menu: boredom. QR ordering: live tracking and games.",
          "Payment \u2014 Paper menu: wave for the bill. QR ordering: Pay Bill button, tip and split bill.",
          "Feedback \u2014 Paper menu: never collected. QR ordering: stars and comment on the homepage.",
        ],
      },
      { kind: "h2", text: "Everything Inside ZAIQA \u2014 the Full List" },
      {
        kind: "p",
        text: "Homepage, menu, cart, live tracking, payment, feedback, kitchen display, table QR codes, order history, and a counter screen with live orders, 8 tables and billing. Tip, split bill, reward points, three waiting games, table change, order cancel, and customer reviews on the homepage.",
      },
      {
        kind: "p",
        text: "For customers without a phone, the counter takes the order directly \u2014 the kitchen, tracking and billing work exactly the same. A location check is built in for dine-in orders, so nobody can order a table's food from home, and the WiFi password stays on the table card, not on the website.",
      },
      { kind: "h2", text: "What Is Still Coming Next?" },
      {
        kind: "p",
        text: "ZAIQA is a working demo, not a finished product. The next steps are connecting a real database so orders work live across many phones at once, adding staff logins and roles, an automatic payment gateway for card payments, and a live chat between customers and staff. The foundation \u2014 menu, cart, kitchen, tracking, payment \u2014 is already built and working.",
      },
      {
        kind: "callout",
        text: "Build the core first, then add the extras. A QR system that takes orders, shows them in the kitchen and takes payment is useful on day one \u2014 chat and logins can wait for day two.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "A QR ordering website removes the slowest parts of eating out: waiting for a menu, waiting to order, waiting for the bill. The customer orders in a minute, watches the food being made, plays a game while waiting, and pays after eating. The kitchen sees every order clearly, with timers and voice alerts. And the restaurant gets feedback, tips and repeat visits \u2014 without printing a single paper menu.",
      },
      {
        kind: "p",
        text: "Want a QR ordering system like this for your restaurant \u2014 or a website that brings customers to your business? Claim a Free Homepage Preview at craftlogic.live (https://craftlogic.live) or email info@craftlogic.live \u2014 see the design before you pay anything.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Does the customer need to download an app to order?",
      },
      {
        kind: "p",
        text: "No. The customer scans the QR code with their normal phone camera and the menu opens in the browser. Nothing to install, nothing to update \u2014 it works on any phone.",
      },
      {
        kind: "p",
        text: "How does payment work in a QR ordering system?",
      },
      {
        kind: "p",
        text: "For dine-in, the customer eats first and pays later. The payment page shows the restaurant's number and QR code; the customer pays from their own payment app, taps \"Payment Done\", and shows the screenshot at the counter.",
      },
      {
        kind: "p",
        text: "What if a customer does not have a smartphone?",
      },
      {
        kind: "p",
        text: "The counter takes the order for them. The kitchen display, tracking and billing work exactly the same, so no customer is ever turned away.",
      },
      {
        kind: "p",
        text: "Can my restaurant get a QR ordering website like ZAIQA?",
      },
      {
        kind: "p",
        text: "Yes. CRAFTLOGIC builds custom QR ordering websites for restaurants \u2014 menu, kitchen display, live tracking, payment, tips and feedback included. Start with a Free Homepage Preview at craftlogic.live (https://craftlogic.live).",
      },
    ],
  },
  {
    slug: "how-to-choose-a-web-designer",
    title: "How to Choose a Web Designer in 2026: 7 Checks",
    description: "Hiring a web designer? Ask these 7 questions first: live sites, a fixed price in writing, who owns your domain \u2014 and the red flags that mean walk away.",
    date: "December 5, 2026",
    published: "2026-12-05",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "46.1% of people judge a business's credibility by its website design (Stanford). Most small businesses hire a web designer only once \u2014 and then live with the result for years.",
      },
      {
        kind: "p",
        text: "So this is not a design decision. It is a hiring decision. Pick the wrong designer and you do not just lose the fee \u2014 you lose months of customers who visited a slow, confusing website and never came back.",
      },
      {
        kind: "p",
        text: "The good news: you can judge a web designer before you pay anything. Ask the right questions, test what they have actually built, and read the answers in writing. Here is how.",
      },
      {
        kind: "image",
        src: "/blog-images/how-to-choose-a-web-designer.jpg",
        alt: "A laptop showing website design mockups, a smartphone, a checklist notebook and a coffee cup on a bright desk, navy blue and teal tones, no people",
      },
      {
        kind: "callout",
        text: "Judge the work, not the sales call. A good designer proves it with live websites you can open on your phone \u2014 not with promises.",
      },
      { kind: "h2", text: "How Do You Choose a Web Designer? Start With the Job, Not the Look" },
      {
        kind: "p",
        text: "Before you call anyone, write down three things in plain words:",
      },
      {
        kind: "list",
        items: [
          "What the site must do \u2014 Get more calls? Take bookings? Sell products? \"Look professional\" is a start, but \"get 5 more appointment requests a month\" is a goal a designer can build around.",
          "Roughly how many pages \u2014 A home, services and contact page is a very different job from a page for every service and every town you serve.",
          "Your budget range \u2014 Prices vary a lot. A clear range gets you honest quotes instead of guesswork.",
        ],
      },
      {
        kind: "p",
        text: "This short brief does two things. It turns vague quotes into comparable ones \u2014 because every designer is now pricing the same job. And it shows you immediately who listens: a good designer asks about your customers first, and about colours last.",
      },
      {
        kind: "callout",
        text: "Write the brief first \u2014 what the site must do, how many pages, your budget range. Two pages of brief beats ten sales calls.",
      },
      { kind: "h2", text: "7 Questions to Ask a Web Designer Before You Hire" },
      { kind: "h2", text: "1. Can I see live websites you have built?" },
      {
        kind: "p",
        text: "Screenshots are easy to polish. Ask for links to live websites, then open them on your phone. Check how fast they load, how easy they are to use, and whether the call or booking button is visible without scrolling.",
      },
      {
        kind: "p",
        text: "Run at least three of them through PageSpeed Insights \u2014 Google's free speed tool \u2014 and read the mobile result. A portfolio is a claim; a live website is evidence. If a designer has no live sites to show, that is your answer.",
      },
      { kind: "h2", text: "2. Is the price fixed \u2014 and what exactly does it include?" },
      {
        kind: "p",
        text: "Get the price in writing, with a list next to it: how many pages, who writes the words, whether photos are included, how many rounds of changes you get, and whether SEO setup is part of the price.",
      },
      {
        kind: "p",
        text: "A fixed, itemised price protects both sides. The cheapest quote and the most expensive quote are usually describing completely different amounts of work \u2014 and you only find out which one you bought when the extra bills arrive.",
      },
      { kind: "h2", text: "3. Who owns the website, the domain, and the accounts?" },
      {
        kind: "p",
        text: "This is the question most owners forget \u2014 and the one that hurts most later. Your domain, your hosting account, and your website must be in your name, with your email, from day one.",
      },
      {
        kind: "p",
        text: "If the designer registers the domain in their own name, you do not own your own website. Leaving them later can mean losing the address your customers know. Get ownership in writing before any money moves.",
      },
      {
        kind: "callout",
        text: "Your domain, your hosting, your accounts \u2014 in your name. If a designer will not put that in writing, walk away.",
      },
      { kind: "h2", text: "4. Who writes the words?" },
      {
        kind: "p",
        text: "A beautiful website with empty or copied words does not sell. Ask who writes the text on each page: you, or the designer? If the designer writes it, is that included in the price, or charged extra?",
      },
      {
        kind: "p",
        text: "Good website words answer the customer's question in seconds \u2014 what you do, where, for how much, and how to reach you. If nobody is responsible for the words, the website will look finished and say nothing.",
      },
      { kind: "h2", text: "5. How will the site work on phones?" },
      {
        kind: "p",
        text: "Most of your customers will visit on a phone. Google judges your site mostly by what it sees on a phone, too \u2014 it finished moving to mobile-first indexing in 2023.",
      },
      {
        kind: "p",
        text: "So ask how the designer tests on phones, not just on a laptop screen. The call button, the booking form and the prices must be easy to reach with one thumb. Open their live sites on your own phone and try to call the business yourself \u2014 if you have to pinch, zoom or squint, the designer has failed this test.",
      },
      { kind: "h2", text: "6. How will customers find it on Google?" },
      {
        kind: "p",
        text: "A website nobody finds is a shop with no street. Ask what search setup is included: page titles, a Google Business Profile connection, fast loading, and pages written around what your customers actually search for.",
      },
      {
        kind: "p",
        text: "And listen carefully to the promise. No one can guarantee a #1 spot on Google \u2014 not a freelancer, not an agency, not anyone. A designer who promises it is either guessing or lying. An honest designer tells you what they will do to help you rank, and what they cannot control.",
      },
      { kind: "h2", text: "7. What will it cost after launch?" },
      {
        kind: "p",
        text: "The launch price is only half the story. Ask what you pay every month after the site goes live \u2014 hosting, updates, small changes \u2014 and what happens if you stop paying.",
      },
      {
        kind: "p",
        text: "Some designers charge a low build price and a high monthly fee that never ends. Others hand you the site and disappear. Neither is wrong on its own, but you should know which one you are buying before you sign.",
      },
      {
        kind: "callout",
        text: "Ask the after-launch price before you sign \u2014 hosting, updates, changes. The cheapest build can become the most expensive website.",
      },
      { kind: "h2", text: "Freelancer, Studio, or Website Builder: Which Fits Your Business?" },
      {
        kind: "p",
        text: "There is no single right answer \u2014 only the right fit for your size and budget.",
      },
      {
        kind: "list",
        items: [
          "Freelance designer \u2014 Best when: small site, tight budget, you want one person who knows your business. Watch out for: one person only \u2014 if they are busy or move on, support stops.",
          "Small studio / agency \u2014 Best when: bigger site, bookings or a shop, you want process and backup. Watch out for: costs more, and you may not work with the person you met at the pitch.",
          "Website builder (DIY) \u2014 Best when: very small budget, simple site, and you enjoy writing your own words. Watch out for: you are the designer, the writer and the support team \u2014 it takes weekends.",
          "Productised service \u2014 Best when: fixed package, fixed monthly price, proven setup. Watch out for: less custom \u2014 check it fits your business before you commit.",
        ],
      },
      {
        kind: "p",
        text: "The deciding question is not price. It is who answers when something breaks. A cheap site with no support costs more in lost customers than a proper site ever will.",
      },
      { kind: "h2", text: "Red Flags: When to Walk Away From a Web Designer" },
      {
        kind: "p",
        text: "Some signs mean \"ask more questions\". These mean \"walk away\":",
      },
      {
        kind: "list",
        items: [
          "A guaranteed #1 ranking on Google \u2014 Impossible to promise, and Google says so itself.",
          "No live websites to show you \u2014 only screenshots, mockups or templates.",
          "The domain or hosting registered in their name, not yours.",
          "No written proposal or contract \u2014 just a price on a phone call.",
          "Pressure to pay everything upfront before any work is shown.",
          "A very low price with no detail on what is included \u2014 the detail is where the extra bills hide.",
        ],
      },
      {
        kind: "callout",
        text: "One red flag is a warning. Two red flags is a decision \u2014 find another designer.",
      },
      { kind: "h2", text: "The 10-Minute Test Before You Pay Anything" },
      {
        kind: "p",
        text: "Do this for every designer on your shortlist. It takes ten minutes and saves months of regret:",
      },
      {
        kind: "list",
        items: [
          "Open three of their live sites on your phone \u2014 Do they load fast? Is the call button visible?",
          "Run one through PageSpeed Insights (free, from Google) and read the mobile score.",
          "Fill in a contact form on one of their sites \u2014 Does it work? Does anyone reply?",
          "Ask who owns the domain and hosting \u2014 and ask for it in writing.",
          "Ask for the price in writing \u2014 fixed, itemised, with the monthly cost after launch.",
          "Ask who writes the words and how many changes are included.",
        ],
      },
      {
        kind: "callout",
        text: "Ten minutes, six checks, before you pay anything. A good designer welcomes the test \u2014 only a bad one fears it.",
      },
      { kind: "h2", text: "What This Means for Your Business" },
      {
        kind: "p",
        text: "Choosing a web designer is choosing who builds the first thing most customers ever see of your business. Get it right and the website quietly brings calls, bookings and sales for years. Get it wrong and you pay twice \u2014 once for the website, and once to fix it.",
      },
      {
        kind: "p",
        text: "So do not hire the cheapest quote, or the loudest promise. Hire the designer whose live sites work on your phone, whose price is fixed and in writing, and who puts your domain in your name.",
      },
      {
        kind: "p",
        text: "And that is exactly how CRAFTLOGIC (https://craftlogic.live/) works. You see the real design for your business first \u2014 a free homepage preview, built for your service and your town, before you pay anything. Only when you like the design do we agree on an exact, all-inclusive quote. No hidden costs, no surprises. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Ready to see what your website could look like? Visit CRAFTLOGIC (https://craftlogic.live/) or write to info@craftlogic.live and claim your free homepage preview today \u2014 then decide with your eyes, not with a sales call.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much does a web designer cost for a small business in 2026?",
      },
      {
        kind: "p",
        text: "It depends on scope: a simple business site usually costs far less than a shop or a booking system, and the cheapest and most expensive quotes often describe different amounts of work. Always ask for a fixed, itemised price in writing \u2014 and compare what is included, not just the number.",
      },
      {
        kind: "p",
        text: "Should I hire a freelancer or an agency to build my website?",
      },
      {
        kind: "p",
        text: "A freelancer is usually cheaper and more personal, which suits a small site; a small studio costs more but brings process and backup if one person is away. Choose by the size of your site and who answers when something breaks \u2014 not by the lowest price.",
      },
      {
        kind: "p",
        text: "Who should own my domain name?",
      },
      {
        kind: "p",
        text: "You should \u2014 always, in your own name, with your own email on the account. If a designer registers your domain in their name, you do not own your own website address, and leaving them later can mean losing it.",
      },
      {
        kind: "p",
        text: "Can a web designer guarantee my site will rank #1 on Google?",
      },
      {
        kind: "p",
        text: "No \u2014 nobody can guarantee a #1 ranking, and Google says so itself. A good designer will explain what they do to help you rank (fast pages, clear titles, local setup) and will never sell you a guaranteed position.",
      },
    ],
  },
  {
    slug: "how-to-reduce-cart-abandonment",
    title: "7 Ways to Reduce Cart Abandonment in 2026",
    description: "70% of online carts are abandoned before checkout. These 7 proven fixes \u2014 clear pricing, guest checkout, faster pages \u2014 turn lost carts into orders.",
    date: "December 6, 2026",
    published: "2026-12-06",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "7 out of 10 shoppers who add a product to their cart never buy it. Research by the Baymard Institute, averaged across about 48 studies, puts the average cart abandonment rate at 70.19%. Most of the sales your store loses are not lost on the product page \u2014 they are lost in the last few steps, after the customer already decided they want the product.",
      },
      {
        kind: "p",
        text: "That is good news. A customer who reached your cart is the easiest sale you will ever make \u2014 they need the checkout to stop getting in their way. These seven fixes recover the most lost orders, in the order that matters most.",
      },
      {
        kind: "image",
        src: "/blog-images/how-to-reduce-cart-abandonment.jpg",
        alt: "A laptop and a smartphone showing a simple online store checkout page with a shopping cart, navy blue and teal tones, a coffee cup beside the laptop, no people",
      },
      { kind: "h2", text: "Why Do Shoppers Abandon Their Carts?" },
      {
        kind: "p",
        text: "The single biggest reason is unexpected cost: 48% of shoppers abandon their cart when shipping, taxes, or fees appear for the first time at checkout. The price they agreed to is not the price they see at the end, so trust breaks and they leave. Other common reasons are forced account creation, too much typing, a missing payment method, and worries about safety and returns.",
      },
      {
        kind: "callout",
        text: "The cart is not where customers change their mind about your product. It is where they change their mind about your checkout.",
      },
      {
        kind: "p",
        text: "Most stores lose sales to two or three reasons at once. Fix the biggest one first \u2014 every recovered cart is a sale from traffic you already paid for.",
      },
      { kind: "h2", text: "7 Ways to Reduce Cart Abandonment in 2026" },
      { kind: "h2", text: "1. Show the Full Price Early" },
      {
        kind: "p",
        text: "Show shipping, taxes, and fees on the product page or in the cart \u2014 never first on the payment screen. A shipping estimate next to \"Add to Cart\", and a free-shipping threshold in the cart (\"Add $12 more for free shipping\"), removes the shock completely.",
      },
      {
        kind: "p",
        text: "If free shipping is not possible, say the exact delivery cost early anyway. Shoppers forgive a delivery fee; they do not forgive a hidden one.",
      },
      { kind: "h2", text: "2. Offer Guest Checkout" },
      {
        kind: "p",
        text: "Forcing a customer to create an account before paying is one of the most expensive mistakes a store can make. A first-time buyer does not want a relationship with your store yet \u2014 they want to buy one thing and leave. Make guest checkout the default path.",
      },
      {
        kind: "p",
        text: "Let the customer pay first, then invite them to create an account afterwards with one click. Returning customers can still sign in \u2014 but nobody should be blocked by a password form when their wallet is already open.",
      },
      {
        kind: "callout",
        text: "Guest checkout first, account creation after the sale. The account is a bonus, never a barrier.",
      },
      { kind: "h2", text: "3. Make Checkout Fast on Mobile" },
      {
        kind: "p",
        text: "More than half of online shopping now happens on a phone, and mobile abandonment runs even higher \u2014 around 80% in some 2026 studies. On a small screen, every extra field and slow step is felt twice as strongly.",
      },
      {
        kind: "p",
        text: "Keep mobile checkout short, use large tap targets, turn on autofill, and keep the order summary visible. Test your own checkout on a real phone, on a slow connection, once a month. If it frustrates you, it is costing you orders every day.",
      },
      { kind: "h2", text: "4. Offer the Payment Methods Shoppers Expect" },
      {
        kind: "p",
        text: "About 25% of shoppers abandon their cart when their preferred payment method is not accepted. Most customers have one way they like to pay \u2014 a card, Apple Pay, Google Pay, PayPal, or buy now, pay later \u2014 and when it is missing, they do not switch methods. They switch stores.",
      },
      {
        kind: "p",
        text: "Offer the main cards plus at least one digital wallet and, where it fits, buy now, pay later. In cash-heavy markets like Pakistan, clear cash-on-delivery can recover a whole group of buyers that card-only checkout loses.",
      },
      { kind: "h2", text: "5. Build Trust at the Payment Step" },
      {
        kind: "p",
        text: "At the payment step, the customer asks one question: \"Is it safe to give this store my money?\" Answer it before they ask. Visible security badges, recognised payment logos, a clear returns policy, and real contact details (a phone number or WhatsApp, not just a form) all lower the fear.",
      },
      {
        kind: "p",
        text: "Real customer reviews with photos near the checkout help too. A store that hides its contact details and returns policy looks like a store that plans to disappear.",
      },
      {
        kind: "callout",
        text: "Trust is built in seconds at checkout \u2014 show security, returns, and a real way to contact you, right where the customer pays.",
      },
      { kind: "h2", text: "6. Recover Lost Carts With a Short Email Sequence" },
      {
        kind: "p",
        text: "Some shoppers will leave anyway \u2014 they were comparing prices, or got distracted. A short abandoned-cart email sequence recovers roughly 5% to 11% of otherwise-lost sales, which makes it one of the highest-return automations a store can run.",
      },
      {
        kind: "p",
        text: "Keep it to two or three emails. The first goes out within an hour and reminds them what is in their cart, with a button back to checkout. The second, a day later, answers the common worry \u2014 delivery, returns, or a small incentive. Never send five emails about one cart: a reminder helps, pressure pushes the customer away for good.",
      },
      { kind: "h2", text: "7. Make Delivery and Returns Crystal Clear" },
      {
        kind: "p",
        text: "Delivery and returns are part of the price. About 48% of shoppers check the return policy before buying. Show a realistic delivery date at checkout (\"Order today, delivered by Thursday\"), not a vague range, and state the return window in plain words.",
      },
      {
        kind: "list",
        items: [
          "Fees appear at the last step \u2014 Leaky checkout. Full price, including delivery, shown early \u2014 High-converting checkout.",
          "Account creation forced before payment \u2014 Leaky checkout. Guest checkout by default \u2014 High-converting checkout.",
          "Long form, slow on mobile \u2014 Leaky checkout. Few fields, autofill, wallets, fast on phone \u2014 High-converting checkout.",
          "One payment method only \u2014 Leaky checkout. Cards, wallets, and buy now, pay later \u2014 High-converting checkout.",
          "No trust signals, returns hidden \u2014 Leaky checkout. Security badges, reviews, clear returns \u2014 High-converting checkout.",
          "Customer leaves and is never contacted \u2014 Leaky checkout. Short email reminder within one hour \u2014 High-converting checkout.",
          "Vague delivery promise \u2014 Leaky checkout. Exact delivery date shown at checkout \u2014 High-converting checkout.",
        ],
      },
      { kind: "h2", text: "Your 15-Minute Cart-Abandonment Audit" },
      {
        kind: "p",
        text: "Open your own store as a customer and check these seven points:",
      },
      {
        kind: "list",
        items: [
          "Add a product \u2014 Is the full price, including delivery, visible before checkout?",
          "Try to pay without an account \u2014 Is guest checkout offered?",
          "Count the fields \u2014 Can you reach the payment step in under a minute on your phone?",
          "Check payment options \u2014 Are cards, a wallet, and your customers' preferred method there?",
          "Look for trust signals \u2014 Are security badges, reviews, and returns visible?",
          "Leave the cart \u2014 Do you get a reminder email within an hour?",
          "Read the delivery promise \u2014 Is there an exact date?",
        ],
      },
      {
        kind: "p",
        text: "Every \"no\" on this list is a leak, and every leak has a fix in this article. Most stores see the biggest lift from the first two fixes alone.",
      },
      { kind: "h2", text: "The Real Cost of Doing Nothing" },
      {
        kind: "p",
        text: "A store with 1,000 carts a month and a 70% abandonment rate completes 300 orders. Recovering just one in ten abandoned carts adds 70 orders a month \u2014 a 23% increase in sales, from the same traffic, with no extra advertising spend. That is why this is the first problem a serious store should fix: the cheapest growth available, because the customer already said yes once.",
      },
      {
        kind: "p",
        text: "If your checkout was built quickly and never revisited, it is almost certainly leaking orders in two or three places above. A custom-built store fixes them properly: fast pages, a short checkout, the payment methods your customers use, and recovery emails that run on their own.",
      },
      {
        kind: "p",
        text: "CRAFTLOGIC builds custom e-commerce websites for brands that want checkout to sell, not leak \u2014 see our work at craftlogic.live/work (https://craftlogic.live/work) and services at craftlogic.live/#services (https://craftlogic.live/#services). Every project starts with a Free Homepage Preview: we design your homepage first, and you pay nothing until you approve it.",
      },
      {
        kind: "p",
        text: "Claim your Free Homepage Preview today at https://craftlogic.live or email info@craftlogic.live \u2014 before you spend more on ads that send shoppers into a leaking checkout.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "What is a good cart abandonment rate for an online store?",
      },
      {
        kind: "p",
        text: "The global average is about 70%, so a store below 60% is already doing well. The best stores reach 50\u201355% by fixing pricing transparency, guest checkout, and mobile speed first.",
      },
      {
        kind: "p",
        text: "How do I calculate my cart abandonment rate?",
      },
      {
        kind: "p",
        text: "Divide completed orders by the number of carts created, subtract that number from 1, and multiply by 100. For example, 300 orders from 1,000 carts is a 70% abandonment rate.",
      },
      {
        kind: "p",
        text: "Do abandoned cart emails really work?",
      },
      {
        kind: "p",
        text: "Yes \u2014 a short sequence of two or three emails recovers roughly 5% to 11% of lost carts. The first email should go out within an hour, while the customer still remembers what they wanted.",
      },
      {
        kind: "p",
        text: "How much does it cost to fix cart abandonment?",
      },
      {
        kind: "p",
        text: "Most fixes are design and setup changes, not new tools: showing prices early, guest checkout, and fewer form fields cost little. A custom-built checkout from CRAFTLOGIC begins with a Free Homepage Preview first. Tell us your budget and we will shape the right plan around it.",
      },
    ],
  },
  {
    slug: "when-to-redesign-your-website",
    title: "When to Redesign Your Website: 7 Signs It's Time in 2026",
    description: "Is your website quietly costing you customers? Learn the 7 signs your site needs a redesign in 2026 \u2014 and when a simple refresh is enough instead.",
    date: "December 8, 2026",
    published: "2026-12-08",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "75% of people judge a business's credibility by its website design. That is the finding of Stanford's well-known web credibility research \u2014 and it means your website is often the first impression, the first salesperson, and the first reason a customer either calls you or clicks away.",
      },
      {
        kind: "p",
        text: "Most business websites have a practical life of 3 to 5 years. After that, the design looks dated, the technology falls behind, and Google's expectations move on. The question is not whether your site will need a redesign one day. The question is whether it needs one now \u2014 or whether a few small fixes will do the job for far less money.",
      },
      {
        kind: "image",
        src: "/blog-images/when-to-redesign-your-website.jpg",
        alt: "A laptop on a bright desk showing a fresh, modern business website in navy blue and teal, beside it a tablet showing a dated, cluttered old website, a notebook with a checklist and a cup of coffee, soft natural daylight, no people",
      },
      { kind: "h2", text: "How Often Should You Redesign Your Website?" },
      {
        kind: "p",
        text: "The honest answer: most small business websites need a meaningful rebuild every 3 to 5 years, with small improvements running continuously in between. A well-built, well-maintained site can last longer. A rushed one can feel old within a year.",
      },
      {
        kind: "p",
        text: "The calendar is a poor guide on its own. What matters is whether the site still does its job: it loads fast on a phone, it looks trustworthy next to your competitors, and it turns visitors into calls, bookings, or orders.",
      },
      {
        kind: "p",
        text: "In 3 to 5 years, a lot changes. Phones get bigger screens and faster connections, Google updates what it rewards, design trends move on, and your own business grows into new services. A site built for 2021 was built for a different internet \u2014 and your customers can feel the difference, even if they cannot name it.",
      },
      {
        kind: "p",
        text: "The habit that saves money: review your website once a year. Open it on your phone, try to call yourself, find your prices, and fill in your own contact form. If that 5-minute test feels awkward, your customers feel it too.",
      },
      { kind: "h2", text: "7 Signs Your Website Needs a Redesign in 2026" },
      { kind: "h2", text: "1. It Is Painful to Use on a Phone" },
      {
        kind: "p",
        text: "Google finished moving to mobile-first indexing in October 2023. In plain words, Google now judges your site mostly by what it sees on a phone \u2014 and most of your customers visit on one.",
      },
      {
        kind: "p",
        text: "Open your homepage on your phone and try to tap your phone number, read your services, and send a message. If you have to pinch, zoom, or squint, the site is failing its biggest test. In one test of 1,020 small business websites, only 12% scored \"good\" on mobile speed \u2014 and 1 in 3 homepages had no tap-to-call link at all.",
      },
      { kind: "h2", text: "2. It Is Slow \u2014 and the Fixes Have Hit Their Ceiling" },
      {
        kind: "p",
        text: "Google's Core Web Vitals give you three clear targets: the main content should appear within 2.5 seconds, the page should respond to taps within 200 milliseconds, and nothing should jump around as it loads.",
      },
      {
        kind: "p",
        text: "If your site is slow on a normal phone connection and every speed fix only helps a little, the problem is usually the foundation \u2014 a heavy theme, an old builder, or outdated hosting. That is a redesign problem, not a settings problem.",
      },
      { kind: "h2", text: "3. Visitors Come but Do Not Get in Touch" },
      {
        kind: "p",
        text: "Traffic without enquiries is the clearest business signal of all. People find you, they look around, and then they leave without calling, booking, or messaging.",
      },
      {
        kind: "p",
        text: "When that happens, the design is usually the cause: the call button is hidden, the form is too long, the prices are missing, or the page never tells the visitor what to do next. A redesign rebuilds that journey so the next step is obvious.",
      },
      { kind: "h2", text: "4. You Cannot Update It Yourself" },
      {
        kind: "p",
        text: "Changing a price, a photo, or your opening hours should take five minutes. If every small change needs a developer \u2014 or you are afraid to touch the site because something might break \u2014 the site owns you instead of the other way around.",
      },
      {
        kind: "p",
        text: "A modern website is built so the owner can edit it safely. If yours is not, the platform underneath it is probably past its best.",
      },
      { kind: "h2", text: "5. It No Longer Matches Your Business" },
      {
        kind: "p",
        text: "Your services changed. Your prices changed. Maybe your brand changed. But your website still tells the old story.",
      },
      {
        kind: "p",
        text: "Customers notice the gap fast. A salon that now offers bridal packages but shows a 2021 price list, or a contractor who now works across the whole city but whose site names one small area, is losing the exact customers it wants most.",
      },
      { kind: "h2", text: "6. It Is Built on Something Outdated" },
      {
        kind: "p",
        text: "An old theme or page builder that is no longer supported, plugins that have not been updated in years, or warnings from your host about the software version \u2014 these are not cosmetic problems. They are security problems.",
      },
      {
        kind: "p",
        text: "Outdated software is the most common way small business websites get hacked. WordPress now recommends PHP 8.3 or newer, and PHP 8.2 stops receiving security fixes on December 31, 2026. If your site cannot be updated safely, it is time to rebuild it on something current.",
      },
      { kind: "h2", text: "7. You Hesitate Before Sending the Link" },
      {
        kind: "p",
        text: "This is the simplest test of all. When a serious prospect asks for your website, do you send the link proudly \u2014 or do you apologise for it first?",
      },
      {
        kind: "p",
        text: "If your sales team avoids sending the link, or you send your Instagram page instead, your website is working against you. A website you are proud to share is not a luxury. It is the whole point.",
      },
      {
        kind: "callout",
        text: "One sign on its own is a symptom. Three or more signs at the same time is a diagnosis \u2014 your website is past due for a redesign.",
      },
      { kind: "h2", text: "Refresh vs Redesign vs Rebuild: Which One Do You Actually Need?" },
      {
        kind: "p",
        text: "Not every tired website needs to be rebuilt from scratch. The right project depends on which layer is broken: the content, the design, or the platform underneath.",
      },
      {
        kind: "list",
        items: [
          "Refresh \u2014 New photos, copy, prices, reviews, same design. Time: Days. Typical cost: A few hundred dollars. Right when the site works well but the content is stale.",
          "Redesign \u2014 New design and structure on the same platform. Time: 2\u20134 weeks. Typical cost: $1,000\u2013$5,000. Right when it looks dated, struggles on phones, or does not convert.",
          "Rebuild \u2014 New design on a new, modern platform. Time: 8\u201312 weeks. Typical cost: $3,000+. Right when the technology is outdated or cannot be updated safely.",
        ],
      },
      {
        kind: "p",
        text: "Most small businesses need a redesign, not a rebuild. A refresh fixes the words. A rebuild replaces the engine. A redesign \u2014 new layout, new mobile experience, faster pages, clearer journey to contact you \u2014 is the sweet spot for a site that is 3 to 5 years old.",
      },
      { kind: "h2", text: "How to Redesign Without Losing Your Google Rankings" },
      {
        kind: "p",
        text: "A redesign done carelessly can destroy years of Google rankings in a single weekend. A redesign done properly keeps every ranking you earned and usually improves them. The difference is a short checklist:",
      },
      {
        kind: "list",
        items: [
          "Keep your page addresses the same wherever possible \u2014 especially the pages that already rank on Google.",
          "Add redirects for every page that moves, so old links and bookmarks still land on the right page.",
          "Keep your best content and your page titles \u2014 do not throw away the words Google already trusts.",
          "Back up the whole site before anything changes, and test the new site on a private link first.",
          "Check speed and mobile layout on real phones before launch, not after.",
          "Ask Google to re-check the site in Search Console once the new design is live.",
        ],
      },
      {
        kind: "callout",
        text: "Never launch a redesign on a Friday evening or during your busiest season. Launch midweek, watch the traffic for a week, and keep the old backup ready.",
      },
      { kind: "h2", text: "What Does a Website Redesign Cost in 2026?" },
      {
        kind: "p",
        text: "For a small business, a professional redesign usually falls between $1,000 and $5,000, depending on the number of pages, the features you need, and how much content must be rewritten. A simple visual refresh costs a few hundred dollars. A full rebuild on a new platform starts higher and takes 8 to 12 weeks.",
      },
      {
        kind: "p",
        text: "Three things move the price most: how many pages the site has, whether it needs booking, payments, or a store, and whether the words and photos are ready or must be created.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, every project begins with a free homepage preview \u2014 so you see the new design before you commit to anything. Tell us your budget and we will shape the right plan around it. You can view recent work at craftlogic.live/work (https://craftlogic.live/work) and the full service list at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "Your website does not need a redesign because it looks old to you. It needs one when it stops doing its job: when it is slow on phones, when visitors leave without getting in touch, when you cannot update it, or when you hesitate to share the link.",
      },
      {
        kind: "p",
        text: "Run the 5-minute test today. Open your site on your phone, try to call yourself, and count the signs. One or two small problems can be fixed. Three or more mean it is time.",
      },
      {
        kind: "p",
        text: "Ready to see what your business could look like online? Claim your free homepage preview at https://craftlogic.live or email info@craftlogic.live \u2014 see the design first, then decide. No payment before you love the preview.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How often should a small business redesign its website?",
      },
      {
        kind: "p",
        text: "Most small business websites need a meaningful redesign every 3 to 5 years, with small content refreshes every year in between. Review the site yearly, and redesign when three or more warning signs appear at the same time.",
      },
      {
        kind: "p",
        text: "How much does a website redesign cost in 2026?",
      },
      {
        kind: "p",
        text: "A professional redesign for a small business usually costs $1,000 to $5,000, while a simple visual refresh costs a few hundred dollars. At CRAFTLOGIC, projects begin with a free homepage preview. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Will a redesign hurt my Google rankings?",
      },
      {
        kind: "p",
        text: "It can \u2014 if URLs change without redirects or good content is deleted. Done properly, with the same page addresses, redirects for moved pages, and the same strong content kept, a redesign protects your rankings and usually improves them.",
      },
      {
        kind: "p",
        text: "What is the difference between a website refresh and a redesign?",
      },
      {
        kind: "p",
        text: "A refresh updates the words, photos, and prices while keeping the same design. A redesign changes the layout, the mobile experience, and the journey to contact you \u2014 and is the right choice when the site looks dated, is slow on phones, or does not bring in enquiries.",
      },
    ],
  },
  {
    slug: "how-customers-find-cleaning-company-online",
    title: "How Customers Find a Cleaning Company Online in 2026",
    description: "Most people Google a cleaning company before they book. Learn what customers search for, and what your website must show to turn clicks into bookings.",
    date: "December 9, 2026",
    published: "2026-12-09",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "A homeowner types \"house cleaning near me\" into Google, opens three results, and books one \u2014 usually within minutes. The companies that win that booking are rarely the cheapest. They are the ones whose website answers every question before the customer has to ask.",
      },
      {
        kind: "p",
        text: "Cleaning is a trust business. You are asking a stranger to come into your home, around your family and your belongings. That is why customers research a cleaning company more carefully than they research a restaurant \u2014 and why your website, not your price list, usually decides who gets the call.",
      },
      {
        kind: "image",
        src: "/blog-images/how-customers-find-cleaning-company-online.jpg",
        alt: "A bright modern living room after a professional deep clean: sparkling kitchen counter with neatly arranged eco cleaning supplies and a spray bottle, folded fresh white towels, a vase with green leaves, sunlight through large windows, navy blue and teal accent cushions, spotless glossy wooden floor, no people",
      },
      { kind: "h2", text: "How Customers Actually Find a Cleaning Company in 2026" },
      {
        kind: "p",
        text: "Most customers follow the same short journey. First, they search Google for phrases like \"cleaning services near me\", \"house cleaning [city]\", or \"deep cleaning cost\". Then they scan the map results and open two or three websites. The one that answers fastest usually gets the booking.",
      },
      {
        kind: "p",
        text: "Almost all of this happens on a phone, often late at night. The customer is on the sofa after work, not sitting at a desk during office hours. If your booking form only works during business hours, or your phone number is the only way to book, you are invisible at the exact moment customers are ready to say yes.",
      },
      { kind: "h2", text: "What customers do in the first 60 seconds" },
      {
        kind: "p",
        text: "They check three things, in this order: do you clean what they need, do you serve their area, and can they see a price. If any of those answers is missing or buried, they tap the back button and open your competitor. You do not lose these customers to a better cleaner \u2014 you lose them to a clearer website.",
      },
      { kind: "h2", text: "What Customers Check Before They Book" },
      {
        kind: "p",
        text: "Once your website passes the 60-second test, customers look for proof. Reviews come first. People trust recent, detailed reviews far more than a big total from years ago, and they notice whether the owner replies. A cleaning company with 40 fresh reviews mentioning deep cleans and reliable arrivals beats one with 200 old, vague ones.",
      },
      {
        kind: "p",
        text: "Photos of real work come second. Before-and-after photos of kitchens, bathrooms, and floors prove your team actually does the work. Stock photos of spotless homes prove nothing about you. Customers can tell the difference, and it shapes who they trust with their keys.",
      },
      {
        kind: "p",
        text: "Then comes the practical proof: are you insured and bonded, is your team background-checked, and do you bring your own supplies? For a business that enters people's homes, these are not nice extras. They are the reason a nervous first-time customer picks you over a cheaper stranger.",
      },
      { kind: "h2", text: "5 Questions Your Website Must Answer in Seconds" },
      {
        kind: "p",
        text: "Every cleaning company website should answer these five questions on the first screen, without making the visitor scroll or call:",
      },
      {
        kind: "list",
        items: [
          "What do you clean? Regular home cleaning, deep cleaning, move-in and move-out, office cleaning, Airbnb turnovers \u2014 name each service plainly.",
          "How much does it cost? A starting price, or a price by home size, beats \"call for a quote\" every time.",
          "Do you come to my area? List the neighbourhoods and towns you serve, so nobody has to guess.",
          "When can you come? Show real availability, or at least your next open slots.",
          "How do I book? One clear button \u2014 \"Book a Clean\" or \"Get My Price\" \u2014 visible on every page, especially on a phone.",
        ],
      },
      {
        kind: "callout",
        text: "Put your price \u2014 or at least a starting price \u2014 on the page. \"Call for a quote\" is the exact spot where most visitors leave.",
      },
      { kind: "h2", text: "Your Own Website vs. a Marketplace Listing" },
      {
        kind: "p",
        text: "Many cleaning companies start on marketplaces like Thumbtack or Angi, and those platforms can fill a schedule fast. But they rent you customers instead of giving you your own. Here is how the options compare:",
      },
      {
        kind: "list",
        items: [
          "Who owns the customer \u2014 Your own website: You. Marketplace (Thumbtack, Angi): The platform. Google Business Profile only: Google.",
          "Commission per booking \u2014 Your own website: None. Marketplace: Yes, per lead or job. Google Business Profile only: None.",
          "Prices shown your way \u2014 Your own website: Yes. Marketplace: Only partly. Google Business Profile only: No.",
          "Online booking on your terms \u2014 Your own website: Yes. Marketplace: Platform's rules. Google Business Profile only: No booking.",
          "Works while you sleep \u2014 Your own website: Yes. Marketplace: Yes. Google Business Profile only: Shows info only.",
          "Builds your brand \u2014 Your own website: Yes. Marketplace: No. Google Business Profile only: Only partly.",
        ],
      },
      {
        kind: "p",
        text: "The smart move is not to choose one and ignore the rest. Use marketplaces to fill empty slots while you are new, keep your Google Business Profile complete and active, and build your own website as the place where repeat customers book directly \u2014 with no commission on every clean.",
      },
      { kind: "h2", text: "Online Booking Is What Fills Empty Slots" },
      {
        kind: "p",
        text: "The cleaning websites that convert best in 2026 share one pattern: booking comes first. The customer picks a service, enters bedrooms and bathrooms, chooses a frequency \u2014 one time, weekly, every two weeks \u2014 sees a price, and books. No phone tag, no waiting for a reply while they are at work.",
      },
      {
        kind: "p",
        text: "Recurring bookings are where the real money is. A customer who books a fortnightly clean is worth twelve jobs a year, not one. A website that makes repeat booking effortless \u2014 saved details, reminders, easy rescheduling \u2014 turns one clean into a year of steady income.",
      },
      { kind: "h2", text: "Start simple if full booking feels too big" },
      {
        kind: "p",
        text: "You do not need a complex system on day one. A quote form that asks for home size, service type, and preferred day \u2014 and replies with a price within the hour \u2014 already beats most competitors. Add a deposit or card-on-file step later, once bookings are flowing. The goal is to let customers say yes the moment they decide, not the next morning when they have changed their mind.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished, while the clean home is still fresh in the customer's mind.",
      },
      { kind: "h2", text: "What Every Cleaning Service Page Must Show" },
      {
        kind: "p",
        text: "Each service needs its own page, because customers search for exact services: \"deep cleaning\", \"move-out cleaning\", \"Airbnb cleaning\". A page that ranks is a page that helps. Every service page should show what is included, how long it takes, real before-and-after photos, a starting price, and the add-ons customers actually ask for \u2014 inside oven, inside fridge, windows, laundry.",
      },
      {
        kind: "callout",
        text: "Show real before-and-after photos of your own work. Stock photos of spotless homes prove nothing about your team.",
      },
      {
        kind: "p",
        text: "Service pages also do quiet work for your local ranking. A page that names your town, your neighbourhoods, and the exact service helps Google match you to \"deep cleaning in [your city]\" \u2014 the search made by someone ready to book today.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "Customers find a cleaning company online the same way they find every local service: a Google search, a quick scan of reviews and photos, and a website that answers in seconds. The cleaner with the clearest website wins the booking \u2014 not the one with the lowest price or the biggest ad budget.",
      },
      {
        kind: "p",
        text: "If your website is still a phone number and a list of services, you are losing bookings every week to competitors who let customers see a price and book in two minutes. The fix is not a bigger website. It is a clearer one: your services, your prices, your area, your reviews, and one booking button that works at midnight.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build fast, modern websites for cleaning companies and local service businesses \u2014 with online booking, real photos of your work, and local SEO that puts you in front of customers searching in your town. See our work at craftlogic.live/work (https://craftlogic.live/work) and our services at craftlogic.live/#services (https://craftlogic.live/#services).",
      },
      {
        kind: "p",
        text: "Want to see what your cleaning company website could look like? Claim a Free Homepage Preview at https://craftlogic.live or reach out via info@craftlogic.live \u2014 before you pay anything.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do customers find a cleaning company online?",
      },
      {
        kind: "p",
        text: "Most customers start with a Google search like \"cleaning services near me\", check the map results and reviews, then open two or three websites. The company whose website shows services, prices, and a booking button fastest usually wins the booking.",
      },
      {
        kind: "p",
        text: "How much does a cleaning company website cost in 2026?",
      },
      {
        kind: "p",
        text: "A professional small-business website typically costs between a few hundred and a few thousand dollars in 2026, depending on pages and features like online booking. With CRAFTLOGIC you see a free homepage preview before committing to anything. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Do cleaning companies need online booking?",
      },
      {
        kind: "p",
        text: "Yes \u2014 most customers search and decide outside working hours, often late at night. A website with an instant quote or booking form captures those customers, while a phone-only business misses them until the next morning.",
      },
      {
        kind: "p",
        text: "What should a cleaning company put on its homepage?",
      },
      {
        kind: "p",
        text: "Your services, a starting price, the areas you serve, recent reviews, real before-and-after photos, and one clear booking button. A visitor should understand what you do and how to book within seconds of landing on the page.",
      },
    ],
  },
  {
    slug: "how-hotel-websites-get-direct-bookings",
    title: "How a Hotel Website Gets More Direct Bookings in 2026",
    description: "Booking.com takes 15\u201325% of every room you sell. A hotel website with live rates and easy booking keeps that money \u2014 here's what it needs in 2026.",
    date: "December 10, 2026",
    published: "2026-12-10",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Every time a guest books your hotel through Booking.com, 15 to 25 cents of every dollar leaves your business before you ever see it. For an independent hotel, that is not a small fee \u2014 it is often the entire profit on the room.",
      },
      {
        kind: "p",
        text: "Online travel agencies \u2014 Booking.com, Expedia, Agoda \u2014 now deliver about 63% of bookings for independent hotels (Cloudbeds 2026, based on 90 million bookings). They are useful for discovery. But every booking that comes through them costs you commission, gives you no guest data, and cancels at roughly twice the rate of a direct booking. The hotels that keep the most money are not the ones that leave the OTAs. They are the ones that quietly move 10 to 20% of their bookings to their own website.",
      },
      {
        kind: "image",
        src: "/blog-images/how-hotel-websites-get-direct-bookings.jpg",
        alt: "A bright modern boutique hotel room at dusk \u2014 neatly made bed with navy blue and teal cushions, a laptop on the desk showing a clean hotel booking page, warm lamps glowing, large window with soft evening city lights, no people, no readable text, calm premium hospitality mood",
      },
      { kind: "h2", text: "How Much Commission Does Booking.com Really Take?" },
      {
        kind: "p",
        text: "Booking.com does not publish one fixed rate. The rate depends on your country, property type, and the agreement you signed. But the published ranges for 2026 are clear enough to do the maths on.",
      },
      {
        kind: "list",
        items: [
          "Booking.com \u2014 15\u201318% commission; Genius discounts add 10\u201315% off your rate on top.",
          "Expedia Group \u2014 18\u201325% commission.",
          "Agoda \u2014 17\u201322% commission.",
          "Airbnb \u2014 About 15.5% host-only fee (since late 2025).",
          "Your own website \u2014 2\u20133% card processing only.",
        ],
      },
      {
        kind: "p",
        text: "Take a 20-room hotel with a $95 average rate and 70% occupancy. That is about $485,000 of room revenue a year. If 60% of it arrives through OTAs at an all-in 18%, the commission is roughly $52,000. Move just 10 percentage points of that revenue to direct bookings and you save about $7,200 a year \u2014 every year (Colchislab, 2026).",
      },
      {
        kind: "p",
        text: "A 30-room hotel that shifts 25 points of its revenue to direct saves $19,942 a year, even after spending $18,000 on marketing to win those bookings (Frontdesko, 2026). The saving funds the website many times over \u2014 before you count the lower cancellations and the guest data you keep.",
      },
      {
        kind: "callout",
        text: "Add up your real commission rate: total commission paid last year \u00f7 total OTA room revenue. Most hotels find it is higher than the rate in their contract \u2014 cancellations, payment fees and programme discounts all add up.",
      },
      { kind: "h2", text: "Why Do Guests Book on Booking.com Instead of Your Website?" },
      {
        kind: "p",
        text: "Guests do not choose Booking.com because they love it. They choose it because it is fast, familiar, and feels safe. One search shows every hotel in the city. One checkout works the same everywhere. Free cancellation is one tap away.",
      },
      {
        kind: "p",
        text: "And Genius members get a discount they cannot get from you \u2014 unless you give them a reason. Your website loses that guest in seconds when there are no live prices on the page, the booking button sends them to a different-looking site, the page is slow on a phone, or there is no reason at all to book direct. The guest does not think \"this hotel has a bad website\". They simply go back to the app that already works.",
      },
      { kind: "h2", text: "What Does a Hotel Website Need to Win Direct Bookings?" },
      {
        kind: "p",
        text: "A direct-booking website is not a brochure with a phone number. It is a booking machine. These are the seven things that matter most:",
      },
      {
        kind: "list",
        items: [
          "Live availability and rates, synced with your booking system \u2014 the site must never sell a room that is already gone.",
          "A booking button on every page \u2014 with a two-tap date picker that works one-handed on a phone.",
          "The booking engine inside your own design \u2014 same domain, same colours, same fonts. If the page suddenly looks different, trust drops and the guest leaves.",
          "Real photos of your real rooms \u2014 guests can tell stock photos from real ones, and they trust real ones.",
          "A clear reason to book direct \u2014 a best-rate promise, free breakfast, late checkout, or a room upgrade. Something Booking.com cannot offer.",
          "Reviews on the page \u2014 guests trust other guests more than they trust your own words.",
          "Free booking links on Google Hotels \u2014 your rates can appear on Google Search and Google Maps at no cost. Most small hotels never turn this on.",
        ],
      },
      {
        kind: "callout",
        text: "Your best direct-booking offer is not a discount. It is a perk Booking.com cannot give: a room upgrade, late checkout, or free breakfast.",
      },
      { kind: "h2", text: "Direct Booking vs OTA Booking: What Do You Actually Keep?" },
      {
        kind: "list",
        items: [
          "Cost on a $150 room \u2014 Booking on Booking.com: $22\u2013$38 in commission. Booking on your website: About $4 in card fees.",
          "Guest's email and phone \u2014 Booking on Booking.com: No \u2014 Booking.com keeps it. Booking on your website: Yes \u2014 yours to keep.",
          "Cancellation rate \u2014 Booking on Booking.com: About 21.8% (roughly double). Booking on your website: About 10.6%.",
          "Repeat guest relationship \u2014 Booking on Booking.com: No \u2014 the guest is Booking.com's. Booking on your website: Yes \u2014 you can email them next time.",
          "Control over price and offers \u2014 Booking on Booking.com: Limited \u2014 parity rules and programmes. Booking on your website: Full \u2014 your rates, your perks.",
          "Who the guest remembers \u2014 Booking on Booking.com: Booking.com. Booking on your website: Your hotel.",
        ],
      },
      {
        kind: "p",
        text: "The gap is not only money. Direct bookings deliver around 9\u201310% more profit per booking than OTA reservations at the same room rate (Lighthouse, 2026). And the guests who book direct spend more on the property and come back more often, because the relationship is with you, not with a platform.",
      },
      {
        kind: "callout",
        text: "OTA guests cancel at about twice the rate of direct guests \u2014 21.8% vs 10.6% (Cloudbeds 2026). Direct bookings are steadier income, not just cheaper income.",
      },
      { kind: "h2", text: "How Do Guests Find Your Website in the First Place?" },
      {
        kind: "p",
        text: "A booking engine alone brings nobody. Guests have to reach your site first \u2014 and the cheapest ways are the ones you already own.",
      },
      {
        kind: "list",
        items: [
          "Your Google Business Profile \u2014 complete photos, real reviews, and a booking link. This is where \"hotel in [city]\" searches are decided.",
          "Google Hotels free booking links \u2014 turn them on and your direct rate appears next to the OTA rates on Google.",
          "Email your past direct guests \u2014 a simple \"book direct and save 10% on your next stay\" beats any ad, and the list costs nothing.",
          "A QR card in every room \u2014 \"Book your next stay direct.\" The guest is already happy with the room.",
          "Social media that links to your website, not to your Booking.com page.",
          "Local search pages \u2014 one page per room type and one for \"[hotel type] in [city]\", so Google can match real searches.",
        ],
      },
      { kind: "h2", text: "Your 30-Day Plan to Move 10% of Bookings Direct" },
      {
        kind: "list",
        items: [
          "Week 1 \u2014 Work out your real commission rate and fix phone booking. If the \"Book now\" button is hard to find on a phone, fix that first.",
          "Week 2 \u2014 Add one direct-booking perk and a best-rate promise on the homepage.",
          "Week 3 \u2014 Turn on Google Hotels free links and refresh your Google Business Profile.",
          "Week 4 \u2014 Email past direct guests with a return-stay offer and put QR cards in the rooms.",
        ],
      },
      {
        kind: "p",
        text: "That is the realistic goal: move 10 to 20% of bookings direct. For a 20-room hotel that is often worth $5,000\u2013$10,000 a year after costs (Colchislab, 2026). The website pays for itself many times over \u2014 and that is before counting the lower cancellations and the guest data you keep.",
      },
      {
        kind: "callout",
        text: "Start with the money, not the design. If you do not know your real commission rate, you cannot know what a direct booking is worth \u2014 and you will keep paying for bookings you could have kept.",
      },
      { kind: "h2", text: "The Bottom Line" },
      {
        kind: "p",
        text: "Booking.com and Expedia will always be part of the mix \u2014 they bring guests who would never have found you. But every booking you move to your own website keeps 15\u201325% more of the room rate in your business, cancels half as often, and gives you a guest you can welcome back.",
      },
      {
        kind: "p",
        text: "A hotel website that takes direct bookings is not a cost. It is the cheapest distribution channel you will ever own.",
      },
      {
        kind: "p",
        text: "Want to see what direct bookings could look like for your hotel? CRAFTLOGIC builds hotel websites with live availability, easy booking, and a reason for guests to book direct \u2014 see our work at craftlogic.live/work (https://craftlogic.live/work) and our services at craftlogic.live/#services (https://craftlogic.live/#services). Claim a Free Homepage Preview at https://craftlogic.live or write to info@craftlogic.live before you pay anything. Tell us your budget and we will shape the right plan around it.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much commission does Booking.com charge hotels in 2026?",
      },
      {
        kind: "p",
        text: "Booking.com's base commission is 15\u201318%, and joining the Genius programme adds a 10\u201315% discount on your rate on top. Many small hotels pay 18\u201322% all-in once programme fees and payment handling are included.",
      },
      {
        kind: "p",
        text: "Is it worth having a hotel website if Booking.com brings most guests?",
      },
      {
        kind: "p",
        text: "Yes. OTAs are good for discovery, but your website is where comparison shoppers decide. A direct-booking website turns the guests OTAs found into guests you keep \u2014 with no commission, lower cancellations, and their contact details for next time.",
      },
      {
        kind: "p",
        text: "What are Google Hotels free booking links?",
      },
      {
        kind: "p",
        text: "Google lets hotels show their direct rates and a booking link on Google Search and Google Maps at no cost. You connect your rates once, and guests can compare your direct price with OTA prices without paying Google anything.",
      },
      {
        kind: "p",
        text: "How long does it take to build a hotel booking website?",
      },
      {
        kind: "p",
        text: "A simple hotel site with a booking engine takes 1\u20132 weeks; a full custom site with live availability, room pages and direct-booking perks takes 4\u20138 weeks. The biggest delay is usually content: real room photos, rates, and policies ready before the build starts.",
      },
    ],
  },
  {
    slug: "how-gym-website-gets-more-members",
    title: "How a Gym Website Turns Trials Into Members in 2026",
    description: "A gym website with clear prices, class booking and a free-trial offer turns January searches into booked trials and paying members. Here is how today.",
    date: "December 11, 2026",
    published: "2026-12-11",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "About 12% of all annual gym sign-ups happen in January, yet most gym websites greet that rush with no prices, no class times, and no way to book a trial. The visitor leaves in under a minute and joins the gym down the road that answered first.",
      },
      {
        kind: "p",
        text: "A 2026 audit of 2,661 gym websites found 70% have no contact form on the homepage at all. That is not a design problem \u2014 it is a revenue problem you can fix before the January rush arrives.",
      },
      {
        kind: "image",
        src: "/blog-images/how-gym-website-gets-more-members.jpg",
        alt: "A bright premium independent gym at dawn, neat dumbbell racks and cardio machines, navy and teal accent lighting, a smartphone on a bench showing a blurred class-booking calendar, large windows with soft morning light, no people, no readable text, no logos",
      },
      {
        kind: "callout",
        text: "January is your biggest sales month. Your website should be ready before it starts, not during it.",
      },
      { kind: "h2", text: "Why Do People Search for a Gym Online First?" },
      {
        kind: "p",
        text: "Nobody walks in blind anymore. A new member searches \"gym near me,\" compares two or three options on their phone, reads reviews, and only then decides where to try.",
      },
      {
        kind: "p",
        text: "Your website is where that decision is won or lost. If prices are hidden and the trial offer is buried, the searcher assumes the worst and moves on.",
      },
      { kind: "h2", text: "What does a first-time visitor check in 30 seconds?" },
      {
        kind: "p",
        text: "Three things: what it costs, when classes run, and how to start. Answer all three on the first screen and you have already beaten most competitors.",
      },
      {
        kind: "p",
        text: "Add your town or neighbourhood in the headline, too. \"Strength training and classes in [your area]\" tells Google and the visitor exactly who the gym is for.",
      },
      { kind: "h2", text: "How Does a Free Trial Offer Turn Visitors Into Members?" },
      {
        kind: "p",
        text: "The free trial is your strongest sales tool, but only if booking it takes seconds. In Gymdesk's 2026 benchmark of 4,594 gyms, 73% of free trials became paying members.",
      },
      {
        kind: "p",
        text: "Timing matters even more. About 48% had converted by day 10, and the window had essentially closed after day 14 \u2014 so a slow reply quietly kills the sale.",
      },
      {
        kind: "callout",
        text: "Trials followed up automatically on day one converted at 85.4%, against 70.8% for manual follow-up.",
      },
      { kind: "h2", text: "What should the trial booking form ask?" },
      {
        kind: "p",
        text: "Name, phone or email, and a chosen class time. That is enough \u2014 every extra field costs you bookings.",
      },
      {
        kind: "p",
        text: "Let the visitor pick a real time slot on the page itself. A booked time is a commitment; a vague \"we will call you\" is easy to forget.",
      },
      { kind: "h2", text: "What Should a Gym Website Show on the Homepage?" },
      {
        kind: "p",
        text: "Think of the homepage as your front desk at its best. It greets, answers the common questions, and books the first visit without making anyone wait.",
      },
      {
        kind: "list",
        items: [
          "Membership prices, clearly listed, including any joining fee.",
          "Class timetable with online booking for each session.",
          "Free trial or guest pass offer, visible without scrolling.",
          "Real photos of your floor, equipment, and classes.",
          "Reviews from real members, with names and results.",
          "Opening hours, address, and parking information.",
        ],
      },
      {
        kind: "callout",
        text: "Hidden prices do not create enquiries. They create exits.",
      },
      { kind: "h2", text: "Why do real photos beat stock photos?" },
      {
        kind: "p",
        text: "A searcher wants to picture themselves in your space, not in a glossy stock gym overseas. Real photos of a clean, well-kept floor build more trust than any slogan.",
      },
      {
        kind: "p",
        text: "Show the equipment people ask about \u2014 squat racks, cardio row, studio space. Honest photos also set expectations, so trial visitors arrive already comfortable.",
      },
      { kind: "h2", text: "Generic Template vs. a Website Built to Sell Memberships" },
      {
        kind: "list",
        items: [
          "Prices \u2014 Generic template site: Hidden, \"contact us\". Website built to convert: Clear plans on the homepage.",
          "Trial booking \u2014 Generic template site: Phone number only. Website built to convert: Pick a class time in seconds.",
          "Class timetable \u2014 Generic template site: Static PDF or image. Website built to convert: Live schedule with booking.",
          "Follow-up \u2014 Generic template site: Manual, when staff remember. Website built to convert: Automatic day-one message.",
          "Reviews \u2014 Generic template site: None or outdated. Website built to convert: Fresh member reviews shown.",
          "Mobile speed \u2014 Generic template site: Slow, heavy images. Website built to convert: Fast on any phone.",
        ],
      },
      {
        kind: "p",
        text: "The gap is not decoration. Every row on the right removes one reason for a visitor to leave without booking.",
      },
      { kind: "h2", text: "How Do Reviews and Local SEO Fill Your Classes?" },
      {
        kind: "p",
        text: "In BrightLocal's 2026 survey, 97% of consumers read reviews for local businesses, and 47% will not use a business with fewer than 20 reviews. For a gym, that means your Google rating is part of your sales team.",
      },
      {
        kind: "p",
        text: "Ask for the review at the right moment \u2014 after a member's first great class or a personal best. A steady trickle of fresh reviews beats a burst from two years ago.",
      },
      { kind: "h2", text: "How does Google decide which gym to show first?" },
      {
        kind: "p",
        text: "Google looks at your Business Profile, your reviews, and whether your website clearly matches the search. A page for each offer \u2014 personal training, classes, student memberships \u2014 gives Google more chances to match you.",
      },
      {
        kind: "p",
        text: "Keep hours, address, and phone number identical everywhere. Small mismatches confuse Google and quietly cost you visibility.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the member feels the win, not a month later.",
      },
      { kind: "h2", text: "What Is the 7-Day Gym Website Checklist?" },
      {
        kind: "p",
        text: "You do not need a rebuild to start. Work through this list and your site will already outsell most local competitors.",
      },
      {
        kind: "list",
        items: [
          "Put membership prices and the trial offer on the homepage.",
          "Add online booking for trials and classes, with real time slots.",
          "Set up an automatic day-one follow-up message for every trial.",
          "Replace stock photos with real photos of your floor and studio.",
          "Show at least five recent member reviews with names.",
          "Check the site loads fast and the booking button is tappable on a phone.",
          "Update your Google Business Profile hours, photos, and booking link.",
        ],
      },
      {
        kind: "p",
        text: "Each step removes one exit. Together, they turn January searches into booked trials instead of missed chances.",
      },
      { kind: "h2", text: "How Much Does a Gym Website Cost to Build Properly?" },
      {
        kind: "p",
        text: "A focused gym website with booking, timetable, and follow-up automation is a one-time investment, not a monthly subscription to a template platform. At CRAFTLOGIC there are no hidden costs. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Compare that with one month of January sign-ups. If a clearer website brings even a handful of extra members who stay, it has paid for itself many times over.",
      },
      {
        kind: "p",
        text: "You can see examples of our work on the portfolio page (https://craftlogic.live/work) and what is included on the services section (https://craftlogic.live/#services). Every build is designed around your gym, your classes, and your members.",
      },
      { kind: "h2", text: "Start With a Free Homepage Preview" },
      {
        kind: "p",
        text: "Before you pay anything, see what your gym's homepage could look like. Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live.",
      },
      {
        kind: "p",
        text: "You approve the design first, then get one exact price. No hidden costs, and no pressure if you decide not to go ahead.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Do gyms still need a website if they use Instagram?",
      },
      {
        kind: "p",
        text: "Yes. Instagram creates interest, but prices, timetables, and trial booking need a home you control. Your website is where a follower becomes a booked trial.",
      },
      {
        kind: "p",
        text: "What is the most important page on a gym website?",
      },
      {
        kind: "p",
        text: "The homepage, because it must show prices, classes, and the trial offer immediately. After that, a clear membership page with online joining does the heavy lifting.",
      },
      {
        kind: "p",
        text: "How fast should a gym follow up a free trial booking?",
      },
      {
        kind: "p",
        text: "The same day. Benchmark data shows automatic day-one follow-up converts far better than manual follow-up, and most trial decisions happen within the first 10 days.",
      },
      {
        kind: "p",
        text: "Should a gym show membership prices online?",
      },
      {
        kind: "p",
        text: "Yes. Hidden prices make searchers assume you are expensive and leave. Clear prices build trust and bring you visitors who are ready to join.",
      },
    ],
  },
  {
    slug: "how-vet-clinic-website-gets-bookings",
    title: "How a Vet Clinic Website Gets More Bookings in 2026",
    description: "Pet owners search 'vet near me' about 1 million times a month in the US. Learn what your vet clinic website must show to win those bookings in 2026.",
    date: "December 12, 2026",
    published: "2026-12-12",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Pet owners search \"vet near me\" about 1 million times a month in the US, and \"emergency vet near me\" adds roughly 450,000 more (Google Ads keyword data, October 2026). If your clinic website does not answer those searches in seconds, the booking goes to the clinic that does.",
      },
      {
        kind: "p",
        text: "A 2026 veterinary marketing statistics compilation reports that 68% of pet owners search online before choosing a clinic and 41% prefer clinics with online booking. Your website is no longer a brochure \u2014 it is your front desk, open when your phones are not.",
      },
      {
        kind: "image",
        src: "/blog-images/how-vet-clinic-website-gets-bookings.jpg",
        alt: "Modern navy and teal veterinary clinic reception with an online appointment booking screen on the counter",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Every \"vet near me\" search is a pet owner ready to book. Your website decides whether they book with you.",
      },
      { kind: "h2", text: "What Do Pet Owners Search for Before Choosing a Vet?" },
      {
        kind: "p",
        text: "Most owners search in two moments. The first is planned care \u2014 vaccines, a wellness exam, a new puppy or kitten check \u2014 usually in the evening after work.",
      },
      {
        kind: "p",
        text: "The second is urgent: a sick pet at night, a weekend injury, a sudden change in behaviour. That owner is stressed, on a phone, and will tap the first clinic that looks open, close, and trustworthy.",
      },
      { kind: "h2", text: "What does a pet owner check in the first 30 seconds?" },
      {
        kind: "p",
        text: "Four things: are you near me, are you open, can I book, and do other owners trust you. Put your town, opening hours, a booking button, and your review rating on the first screen and you have answered all four.",
      },
      {
        kind: "p",
        text: "About 72% of veterinary website traffic comes from mobile devices (CUFinder data, 2026). If the booking button is hard to tap or the page loads slowly on a phone, the owner simply taps the next clinic.",
      },
      { kind: "h2", text: "How Does Online Booking Turn Searches Into Appointments?" },
      {
        kind: "p",
        text: "Many owners look for a clinic after your front desk has closed. If they can see real appointment times and book on the spot, you get the visit \u2014 if they must call back tomorrow, many book wherever they can tonight.",
      },
      {
        kind: "p",
        text: "Online booking works best for visit types that suit self-booking: wellness exams, vaccines, nail trims, and new-client visits. Sick visits, surgery, and dental work usually still need a call so your team can triage and prepare an estimate.",
      },
      {
        kind: "callout",
        text: "Put the booking button on the homepage, every service page, and your Google Business Profile \u2014 not buried in a menu.",
      },
      { kind: "h2", text: "What should the booking form ask?" },
      {
        kind: "p",
        text: "Owner name, pet name and species, visit type, and a chosen time. That is enough to confirm the appointment and send a reminder.",
      },
      {
        kind: "p",
        text: "Every extra field costs bookings. Ask for medical history after the appointment is confirmed, not before.",
      },
      {
        kind: "p",
        text: "Our guide to how a booking system saves hours every week (https://craftlogic.live/blog/how-a-booking-system-saves-hours-every-week) shows how the same setup also cuts phone tag for your team.",
      },
      { kind: "h2", text: "What Should a Vet Clinic Website Show on the Homepage?" },
      {
        kind: "p",
        text: "Think of the homepage as your receptionist at her best. She greets, answers the common questions, and books the visit without making anyone wait.",
      },
      {
        kind: "list",
        items: [
          "Book Appointment button, visible without scrolling on a phone.",
          "Opening hours, including Saturday and holiday hours.",
          "Services with clear starting prices where you can \u2014 58% of owners prefer transparent pricing online.",
          "Meet the vets \u2014 real names, photos, and qualifications.",
          "Real reviews from pet owners, recent and with names.",
          "Address, parking, and directions for first-time visitors.",
        ],
      },
      {
        kind: "callout",
        text: "Owners are trusting you with a family member. Real vet names, photos, and qualifications build that trust faster than any slogan.",
      },
      { kind: "h2", text: "Why does each service need its own page?" },
      {
        kind: "p",
        text: "Owners search for the exact problem: \"cat dental cleaning,\" \"puppy vaccinations,\" \"rabbit vet near me.\" A page for each service gives Google a clear match for that search.",
      },
      {
        kind: "p",
        text: "Each page should say what the visit includes, what it roughly costs, and how to book it. That is helpful content for the owner and a ranking signal for Google at the same time.",
      },
      { kind: "h2", text: "Generic Template vs. a Website Built to Book Appointments" },
      {
        kind: "list",
        items: [
          "Booking \u2014 Generic template site: Phone number only. Website built to convert: Real appointment times, booked in seconds.",
          "Hours \u2014 Generic template site: Buried in the footer. Website built to convert: On the first screen, with holiday hours.",
          "Prices \u2014 Generic template site: \"Call for pricing\". Website built to convert: Clear starting prices per service.",
          "Emergency info \u2014 Generic template site: Missing or vague. Website built to convert: After-hours instructions and referral hospital.",
          "Reviews \u2014 Generic template site: None or outdated. Website built to convert: Fresh owner reviews shown.",
          "Mobile speed \u2014 Generic template site: Slow, heavy images. Website built to convert: Fast on any phone.",
        ],
      },
      {
        kind: "p",
        text: "The difference is not decoration. Every row on the right removes one reason for a worried owner to choose another clinic.",
      },
      { kind: "h2", text: "How Should Your Website Handle Emergency Searches?" },
      {
        kind: "p",
        text: "\"Emergency vet near me\" is one of the highest-intent searches in your industry. The owner does not need a long article \u2014 they need to know, right now, whether you can help.",
      },
      {
        kind: "p",
        text: "If you offer emergency care, say so clearly with the hours and a tap-to-call button. If you close at night, name the emergency hospital you refer to, with its address and phone number.",
      },
      { kind: "h2", text: "What belongs on an after-hours page?" },
      {
        kind: "list",
        items: [
          "Your closing time and when you reopen.",
          "The emergency hospital you recommend, with phone and address.",
          "Warning signs that cannot wait until morning, written by your vets.",
          "A booking link for the next available routine appointment.",
        ],
      },
      {
        kind: "callout",
        text: "An honest after-hours page earns trust even when you are closed \u2014 and brings the owner back to you for follow-up care.",
      },
      { kind: "h2", text: "How Do Reviews and Local SEO Fill Your Appointment Book?" },
      {
        kind: "p",
        text: "In BrightLocal's 2026 survey, 97% of consumers read reviews for local businesses. For a vet clinic, your Google rating is part of your clinical reputation.",
      },
      {
        kind: "p",
        text: "Ask for the review at the right moment \u2014 after a healthy check-up or a pet going home well. A steady flow of fresh reviews beats a burst from two years ago, and replying to every review shows owners you care.",
      },
      { kind: "h2", text: "How does Google decide which clinic to show first?" },
      {
        kind: "p",
        text: "Google looks at your Business Profile, your reviews, and whether your website clearly matches the search. Keep your name, address, phone, and hours identical everywhere \u2014 mismatches confuse Google and cost visibility.",
      },
      {
        kind: "p",
        text: "Our guide on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the profile side step by step, and how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) covers asking for reviews the right way.",
      },
      { kind: "h2", text: "What Is the 7-Day Vet Clinic Website Checklist?" },
      {
        kind: "p",
        text: "You do not need a rebuild to start. Work through this list and your site will already out-book most local competitors.",
      },
      {
        kind: "list",
        items: [
          "Put a Book Appointment button and today's hours on the first screen.",
          "Add online booking for wellness, vaccine, and new-client visits.",
          "Publish clear starting prices for your most common services.",
          "Add an after-hours page with your emergency referral hospital.",
          "Show your vets' names, photos, and qualifications.",
          "Display recent reviews and ask happy owners for new ones.",
          "Check the site loads fast and every button is tappable on a phone.",
        ],
      },
      {
        kind: "p",
        text: "Each step removes one exit. Together, they turn \"vet near me\" searches into booked appointments instead of missed calls.",
      },
      { kind: "h2", text: "How Much Does a Vet Clinic Website Cost to Build Properly?" },
      {
        kind: "p",
        text: "A focused clinic website with online booking, service pages, and review display is a one-time investment, not a monthly template subscription. At CRAFTLOGIC there are no hidden costs. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Compare that with the value of one new client who stays for the life of their pet \u2014 years of exams, vaccines, dental care, and food. A website that wins even a few extra clients a month pays for itself quickly.",
      },
      {
        kind: "p",
        text: "You can see examples of our work on the portfolio page (https://craftlogic.live/work) and what is included on the services section (https://craftlogic.live/#services). Every build is designed around your clinic, your team, and your patients.",
      },
      { kind: "h2", text: "Start With a Free Homepage Preview" },
      {
        kind: "p",
        text: "Before you pay anything, see what your clinic's homepage could look like. Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live.",
      },
      {
        kind: "p",
        text: "You approve the design first, then get one exact price. No hidden costs, and no pressure if you decide not to go ahead.",
      },
      {
        kind: "callout",
        text: "See your new homepage first. Pay only if you love it.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do pet owners find a vet clinic online?",
      },
      {
        kind: "p",
        text: "Most search \"vet near me\" on Google, compare the top few clinics on their phone, and check reviews, hours, and booking options. The clinic that answers fastest and clearest usually gets the appointment.",
      },
      {
        kind: "p",
        text: "Should a vet clinic offer online booking?",
      },
      {
        kind: "p",
        text: "Yes, at least for wellness exams, vaccines, and new-client visits. Owners often search in the evening, and a clinic they can book immediately wins over one they must call tomorrow.",
      },
      {
        kind: "p",
        text: "Should a vet clinic show prices on its website?",
      },
      {
        kind: "p",
        text: "Clear starting prices help. Owners prefer transparent pricing, and hidden prices make many assume you are expensive and choose a clinic that answers openly.",
      },
      {
        kind: "p",
        text: "What should a vet website show for emergencies?",
      },
      {
        kind: "p",
        text: "Whether you are open, a tap-to-call button, and \u2014 if you close at night \u2014 the emergency hospital you refer to with its phone and address. Warning signs that cannot wait also belong on that page.",
      },
    ],
  },
  {
    slug: "how-plumber-website-gets-calls",
    title: "How a Plumber Website Gets More Calls in 2026",
    description: "See how a plumber website with clear services, service areas, real reviews and tap-to-call turns urgent Google searches into booked jobs in 2026.",
    date: "December 14, 2026",
    published: "2026-12-14",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Homeowners search \"plumbers near me\" about 823,000 times a month in the US (Google Ads keyword data, November 2026). Most of those searches happen with water on the floor \u2014 and the plumber who answers first usually gets the job.",
      },
      {
        kind: "p",
        text: "That is why a plumber website in 2026 is not a brochure. It is a call machine: it must show, in seconds, that you fix this problem, cover this area, and can be reached right now.",
      },
      {
        kind: "image",
        src: "/blog-images/how-plumber-website-gets-calls.jpg",
        alt: "Navy and teal kitchen with chrome plumbing pipes, professional plumber tools and a smartphone showing an incoming call",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Every \"plumbers near me\" search is a homeowner ready to call. Your website decides whether they call you or the next plumber.",
      },
      { kind: "h2", text: "What Do Homeowners Search for When They Need a Plumber?" },
      {
        kind: "p",
        text: "Plumbing searches come in two moments. The first is an emergency: a burst pipe, a blocked drain, no hot water, a leaking toilet at midnight.",
      },
      {
        kind: "p",
        text: "The second is planned work: a bathroom renovation, a new water heater, a kitchen refit. That homeowner compares quotes calmly \u2014 but still starts on Google.",
      },
      { kind: "h2", text: "What does a homeowner check in the first 30 seconds?" },
      {
        kind: "p",
        text: "Four things: do you fix my problem, do you cover my area, are you open now, and do other homeowners trust you. Answer all four on the first screen and the call button does the rest.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 research found 97% of consumers read reviews for local businesses, and 68% will only use a business rated 4 stars or higher. A plumber with no visible rating starts every search at a disadvantage.",
      },
      { kind: "h2", text: "How Does a Tap-to-Call Button Turn Searches Into Jobs?" },
      {
        kind: "p",
        text: "An emergency searcher is on a phone, often standing in water. If your number is buried in a footer or only on a contact page, they tap the next result instead.",
      },
      {
        kind: "p",
        text: "Put a large tap-to-call button at the top of every page, fixed on mobile so it stays visible while scrolling. One tap should start the call \u2014 no copying numbers, no forms first.",
      },
      {
        kind: "callout",
        text: "On mobile, your phone number is your most important button. Make it big, fixed, and tappable on every page.",
      },
      { kind: "h2", text: "What about homeowners who cannot call right now?" },
      {
        kind: "p",
        text: "Some searchers are at work, in a meeting, or comparing quotes for planned work. Give them a short quote form: name, phone, suburb, and the problem in one line.",
      },
      {
        kind: "p",
        text: "A form that asks for ten fields gets abandoned. A form that asks for four gets filled \u2014 and every filled form is a job your competitor never heard about.",
      },
      { kind: "h2", text: "What Services and Areas Should a Plumber Website Show?" },
      {
        kind: "p",
        text: "Google matches searches to pages. A single page that says \"we do all plumbing\" matches almost nothing well.",
      },
      {
        kind: "p",
        text: "Give each main service its own page: emergency plumbing, blocked drains, hot water systems, leak detection, bathroom renovations, and gas fitting where licensed. Each page answers one search properly.",
      },
      { kind: "h2", text: "How do service-area pages win local searches?" },
      {
        kind: "p",
        text: "Homeowners search with their suburb or town attached. A page for each main area you cover \u2014 with real jobs, real reviews, and local details \u2014 tells Google exactly where you work.",
      },
      {
        kind: "p",
        text: "Do not copy the same text onto twenty suburb pages and change only the name. Google treats that as thin content, and homeowners can smell it too.",
      },
      {
        kind: "callout",
        text: "One page per service, one honest page per main area. That is how a small plumbing company outranks a big directory.",
      },
      { kind: "h2", text: "How Do Reviews and Photos Build Trust Before the Call?" },
      {
        kind: "p",
        text: "Plumbing is a trust purchase: a stranger comes into the home and names a price for work the homeowner cannot judge. Reviews remove that fear before the call.",
      },
      {
        kind: "p",
        text: "Show your Google rating and review count on the homepage, and quote recent reviews that mention the exact things homeowners worry about: honest pricing, arriving on time, leaving the place clean.",
      },
      {
        kind: "p",
        text: "BrightLocal also found 74% of consumers only consider reviews from the last three months. Ask for a review on the day the job is finished, while the relief is fresh \u2014 not weeks later.",
      },
      {
        kind: "p",
        text: "Real photos help just as much: your van, your team, finished bathrooms, a new hot water unit installed neatly. Stock photos of smiling models convince nobody.",
      },
      { kind: "h2", text: "What Should an Emergency Plumber Website Say After Hours?" },
      {
        kind: "p",
        text: "A burst pipe at 2 a.m. does not wait for office hours. If you offer 24/7 emergency callouts, say so in the header, on the homepage, and on your Google Business Profile \u2014 with the same phone number everywhere.",
      },
      {
        kind: "p",
        text: "If you do not work nights, say when you do start and what the homeowner should do meanwhile, like turning off the main water valve. Honest, helpful answers still win the morning call.",
      },
      {
        kind: "callout",
        text: "After hours, clarity beats promises. State your real hours and your real emergency offer \u2014 then answer fast.",
      },
      { kind: "h2", text: "Generic Template vs. a Website Built to Get Plumbing Calls" },
      {
        kind: "list",
        items: [
          "Emergency help now \u2014 Generic template site: Phone number in the footer. Website built for calls: Fixed tap-to-call button on every page.",
          "\"Do you fix this?\" \u2014 Generic template site: One vague services list. Website built for calls: A page for each main service.",
          "\"Do you cover my suburb?\" \u2014 Generic template site: \"Serving the wider area\". Website built for calls: Honest pages for each main area.",
          "Trust \u2014 Generic template site: Stock photos, no rating. Website built for calls: Google rating, recent reviews, real job photos.",
          "After hours \u2014 Generic template site: No hours shown. Website built for calls: Clear emergency offer and real hours.",
          "Quote requests \u2014 Generic template site: Long contact form. Website built for calls: Four-field quote form.",
        ],
      },
      { kind: "h2", text: "How Fast Must a Plumber Website Load on a Phone?" },
      {
        kind: "p",
        text: "Speed is part of the sale. A homeowner with a flooding kitchen will not wait for a heavy homepage full of giant images and sliders.",
      },
      {
        kind: "p",
        text: "Keep pages light, compress photos, and test on a real phone with mobile data. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) explains what slow pages cost you.",
      },
      {
        kind: "p",
        text: "The same applies to your Google Business Profile: correct hours, service areas, photos, and fresh reviews. Our post on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers that side step by step.",
      },
      { kind: "h2", text: "A 7-Step Checklist to Get More Plumbing Calls" },
      {
        kind: "list",
        items: [
          "Put a fixed tap-to-call button on every mobile page.",
          "Build one page for each main service you offer.",
          "Add honest pages for the main areas you cover.",
          "Show your Google rating and recent reviews on the homepage.",
          "Ask every customer for a review the day the job finishes.",
          "State your emergency offer and real hours clearly.",
          "Add a four-field quote form for planned work.",
        ],
      },
      {
        kind: "callout",
        text: "Do these seven things and your website stops being a brochure \u2014 it becomes the hardest-working member of your team.",
      },
      { kind: "h2", text: "See Your New Plumber Website Before You Pay Anything" },
      {
        kind: "p",
        text: "You can see real examples of our work on the CRAFTLOGIC portfolio (https://craftlogic.live/work) and the full list of website services (https://craftlogic.live/#services) we build for local businesses.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live \u2014 see your new homepage first, then decide. Tell us your budget and we will shape the right plan around it. The exact plan is agreed before work begins.",
      },
      {
        kind: "callout",
        text: "Free Homepage Preview first, exact price after approval, no hidden costs. That is how CRAFTLOGIC works.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much does a plumber website cost in 2026?",
      },
      {
        kind: "p",
        text: "A professional plumber website with service pages, area pages, reviews, and tap-to-call is shaped around your budget with CRAFTLOGIC. The exact plan depends on pages and features, and it is agreed before work begins.",
      },
      {
        kind: "p",
        text: "Do plumbers really need a website if they have Google reviews?",
      },
      {
        kind: "p",
        text: "Yes. Reviews help homeowners choose, but the website answers the next questions: services, areas, hours, and how to book. Without it, the call often goes to a competitor whose site answers first.",
      },
      {
        kind: "p",
        text: "What is the most important page on a plumber website?",
      },
      {
        kind: "p",
        text: "The homepage, because most emergency searches land there first. It must show your main services, areas, rating, hours, and a tap-to-call button without scrolling.",
      },
      {
        kind: "p",
        text: "How do I get more Google reviews for my plumbing company?",
      },
      {
        kind: "p",
        text: "Ask on the day the job is finished and send a direct review link by text message. Recent reviews matter most, so a steady flow beats a one-time push.",
      },
    ],
  },
  {
    slug: "how-electrician-website-gets-calls",
    title: "How an Electrician Website Gets More Calls in 2026",
    description: "See how an electrician website with clear services, licence proof, real reviews and tap-to-call turns urgent Google searches into booked jobs in 2026.",
    date: "December 15, 2026",
    published: "2026-12-15",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "Homeowners search \"electrician near me\" about 368,000 times a month in the US (Google Ads keyword data, November 2026). Many of those searches happen in the dark, with a tripped breaker, a burning smell, or a house with no power at all.",
      },
      {
        kind: "p",
        text: "That is why an electrician website in 2026 is not a brochure. It is a safety check and a call button in one: it must prove, in seconds, that you are licensed, you cover this area, and you can be reached right now.",
      },
      {
        kind: "image",
        src: "/blog-images/how-electrician-website-gets-calls.jpg",
        alt: "Navy and teal electrical panel with circuit breakers, EV home charger, electrician tools and a smartphone showing an incoming call",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Every \"electrician near me\" search is a homeowner ready to call. Your website decides whether they trust you with their home \u2014 or call the next electrician.",
      },
      { kind: "h2", text: "What Do Homeowners Search for When They Need an Electrician?" },
      {
        kind: "p",
        text: "Electrical searches split into two very different moments. The first is urgent: no power, sparking outlets, a breaker that keeps tripping, an emergency at night \u2014 \"emergency electrician near me\" alone is searched about 22,200 times a month in the US.",
      },
      {
        kind: "p",
        text: "The second is planned, higher-value work: an EV charger installation, a panel upgrade, a generator, rewiring a renovation. That homeowner compares quotes calmly, reads reviews carefully, and still starts on Google.",
      },
      { kind: "h2", text: "What does a homeowner check in the first 30 seconds?" },
      {
        kind: "p",
        text: "Four things: are you licensed, do you fix my problem, do you cover my area, and do other homeowners trust you. Answer all four on the first screen and the call button does the rest.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 research found 97% of consumers read reviews for local businesses, and 68% will only use a business rated 4 stars or higher. An electrician with no visible rating starts every search at a disadvantage.",
      },
      { kind: "h2", text: "Why Does Licence Proof Matter More for Electricians?" },
      {
        kind: "p",
        text: "Electricity is the one trade where a bad job can burn a house down. Homeowners know this, so they look for proof before they look for price.",
      },
      {
        kind: "p",
        text: "Show your licence number, insurance, and any certifications on the homepage and in the footer of every page \u2014 not buried on an About page nobody opens. If your state or country has a public licence register, link to your listing so anyone can verify it in one tap.",
      },
      {
        kind: "callout",
        text: "For electricians, trust is not a slogan. A visible licence number and insurance proof, above the fold, is what turns a nervous homeowner into a caller.",
      },
      { kind: "h2", text: "How Does a Tap-to-Call Button Turn Searches Into Jobs?" },
      {
        kind: "p",
        text: "An emergency searcher is on a phone, often in a dark house. If your number sits in a footer or only on a contact page, they tap the next result instead.",
      },
      {
        kind: "p",
        text: "Put a large tap-to-call button at the top of every page, fixed on mobile so it stays visible while scrolling. One tap should start the call \u2014 no copying numbers, no forms first.",
      },
      {
        kind: "callout",
        text: "On mobile, your phone number is your most important button. Make it big, fixed, and tappable on every page.",
      },
      { kind: "h2", text: "What about homeowners planning bigger work?" },
      {
        kind: "p",
        text: "EV charger and panel-upgrade customers rarely call first \u2014 they ask for a quote. Give them a short form: name, phone, suburb, and the job in one line, with an optional photo upload of their panel.",
      },
      { kind: "h2", text: "What Services and Areas Should an Electrician Website Show?" },
      {
        kind: "p",
        text: "Google matches searches to pages. A single page that says \"we do all electrical work\" matches almost nothing well.",
      },
      {
        kind: "p",
        text: "Give each main service its own page: emergency electrician, EV charger installation, panel upgrades, fault finding, lighting, and safety inspections where you offer them. Each page answers one search properly, with real prices or price ranges where you can.",
      },
      { kind: "h2", text: "How do service-area pages win local searches?" },
      {
        kind: "p",
        text: "Homeowners search with their suburb or town attached. A page for each main area you cover \u2014 with real jobs, real reviews, and local details \u2014 tells Google exactly where you work.",
      },
      {
        kind: "callout",
        text: "One page per service, one honest page per main area. That is how a small electrical company outranks a big directory.",
      },
      { kind: "h2", text: "How Do Reviews and Photos Build Trust Before the Call?" },
      {
        kind: "p",
        text: "Letting a stranger open your switchboard is a trust purchase. Reviews remove that fear before the call is made.",
      },
      {
        kind: "p",
        text: "Show your Google rating and review count on the homepage, and quote recent reviews that mention what homeowners worry about: honest pricing, arriving on time, explaining the fault clearly, leaving the place clean.",
      },
      {
        kind: "p",
        text: "BrightLocal also found 74% of consumers only consider reviews from the last three months, and 47% will not use a business with fewer than 20 reviews. Ask for a review on the day the job is finished, while the relief is fresh.",
      },
      { kind: "h2", text: "What Should an Emergency Electrician Website Say After Hours?" },
      {
        kind: "p",
        text: "A house with no power at 2 a.m. does not wait for office hours. If you offer 24/7 emergency callouts, say so in the header, on the homepage, and on your Google Business Profile \u2014 with the same phone number everywhere.",
      },
      {
        kind: "p",
        text: "If you do not work nights, say when you do start and what the homeowner should do meanwhile, like switching off the faulty circuit at the breaker. Honest, helpful answers still win the morning call.",
      },
      {
        kind: "callout",
        text: "After hours, clarity beats promises. State your real hours and your real emergency offer \u2014 then answer fast.",
      },
      { kind: "h2", text: "Generic Template vs. a Website Built to Get Electrical Calls" },
      {
        kind: "list",
        items: [
          "Emergency help now \u2014 Generic template site: Phone number in the footer. Website built for calls: Fixed tap-to-call button on every page.",
          "\"Are you licensed?\" \u2014 Generic template site: No licence shown. Website built for calls: Licence number and insurance on every page.",
          "\"Do you install EV chargers?\" \u2014 Generic template site: One vague services list. Website built for calls: A page for each main service.",
          "\"Do you cover my suburb?\" \u2014 Generic template site: \"Serving the wider area\". Website built for calls: Honest pages for each main area.",
          "Trust \u2014 Generic template site: Stock photos, no rating. Website built for calls: Google rating, recent reviews, real job photos.",
          "Quote requests \u2014 Generic template site: Long contact form. Website built for calls: Four-field quote form with photo upload.",
        ],
      },
      { kind: "h2", text: "How Fast Must an Electrician Website Load on a Phone?" },
      {
        kind: "p",
        text: "Speed is part of the sale. A homeowner standing in a dark hallway will not wait for a heavy homepage full of giant images and sliders.",
      },
      {
        kind: "p",
        text: "Keep pages light, compress photos, and test on a real phone with mobile data. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) explains what slow pages cost you.",
      },
      {
        kind: "p",
        text: "The same applies to your Google Business Profile: correct hours, service areas, photos, and fresh reviews. Our post on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers that side step by step.",
      },
      { kind: "h2", text: "A 7-Step Checklist to Get More Electrical Calls" },
      {
        kind: "list",
        items: [
          "Put a fixed tap-to-call button on every mobile page.",
          "Show your licence number and insurance proof above the fold.",
          "Build one page for each main service you offer.",
          "Add honest pages for the main areas you cover.",
          "Show your Google rating and recent reviews on the homepage.",
          "Ask every customer for a review the day the job finishes.",
          "Add a four-field quote form for planned work like EV chargers.",
        ],
      },
      {
        kind: "callout",
        text: "Do these seven things and your website stops being a brochure \u2014 it becomes the hardest-working member of your team.",
      },
      { kind: "h2", text: "See Your New Electrician Website Before You Pay Anything" },
      {
        kind: "p",
        text: "You can see real examples of our work on the CRAFTLOGIC portfolio (https://craftlogic.live/work) and the full list of website services (https://craftlogic.live/#services) we build for local businesses.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live \u2014 see your new homepage first, then decide. Tell us your budget and we will shape the right plan around it. The exact plan is agreed before work begins.",
      },
      {
        kind: "callout",
        text: "Free Homepage Preview first, exact price after approval, no hidden costs. That is how CRAFTLOGIC works.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much does an electrician website cost in 2026?",
      },
      {
        kind: "p",
        text: "A professional electrician website with service pages, area pages, reviews, and tap-to-call is shaped around your budget with CRAFTLOGIC. The exact plan depends on pages and features, and it is agreed before work begins.",
      },
      {
        kind: "p",
        text: "Do electricians really need a website if they have Google reviews?",
      },
      {
        kind: "p",
        text: "Yes. Reviews help homeowners choose, but the website answers the next questions: licence, services, areas, hours, and how to book. Without it, the call often goes to a competitor whose site answers first.",
      },
      {
        kind: "p",
        text: "What is the most important page on an electrician website?",
      },
      {
        kind: "p",
        text: "The homepage, because most emergency searches land there first. It must show your licence, main services, areas, rating, hours, and a tap-to-call button without scrolling.",
      },
      {
        kind: "p",
        text: "How do I get more Google reviews for my electrical company?",
      },
      {
        kind: "p",
        text: "Ask on the day the job is finished and send a direct review link by text message. Recent reviews matter most, so a steady flow beats a one-time push.",
      },
    ],
  },
  {
    slug: "how-roofing-website-gets-calls",
    title: "How a Roofing Website Gets More Inspection Calls in 2026",
    description: "A roofing website that shows pricing guidance, licence proof and recent reviews turns 'roofing companies near me' searches into inspection calls.",
    date: "December 16, 2026",
    published: "2026-12-16",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Roofing companies near me\" drew about 301,000 US searches a month in Google Ads keyword data pulled in November 2026. That is not casual browsing \u2014 it is a homeowner with a leak, missing shingles, or a roof they no longer trust, looking for someone to call today.",
      },
      {
        kind: "p",
        text: "Your Google profile may win the click, but your roofing website decides whether that click becomes an inspection call. If the site hides your licence, your pricing guidance, and your recent work, the homeowner simply taps back and calls the next roofer.",
      },
      {
        kind: "image",
        src: "/blog-images/how-roofing-website-gets-calls.jpg",
        alt: "New navy shingle roof on a house at sunset with roofing tools and a smartphone showing an incoming call \u2014 how a roofing website gets more inspection calls",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A roofing website has one job: turn a worried homeowner's search into a booked inspection.",
      },
      { kind: "h2", text: "What do homeowners search for when they need a roofer?" },
      {
        kind: "p",
        text: "Most searches name the job, not your company. Alongside \"roofing companies near me,\" homeowners search \"roof repair near me\" (about 110,000 US searches a month in the same November 2026 data) and \"roof replacement near me\" (about 49,500 a month).",
      },
      {
        kind: "p",
        text: "Each search wants a different answer. A repair searcher wants speed and a phone number; a replacement searcher wants proof, materials, and price guidance before anyone climbs a ladder.",
      },
      {
        kind: "callout",
        text: "Give repair, replacement, and storm damage their own clear sections \u2014 one generic \"services\" paragraph answers none of them.",
      },
      { kind: "h2", text: "Why do homeowners check reviews before calling a roofer?" },
      {
        kind: "p",
        text: "In Roofing Contractor magazine's 2026 homeowner survey, 62% of homeowners called online reviews very or extremely important when choosing a roofer. BrightLocal's Local Consumer Review Survey 2026 (1,002 US adults) found 97% read reviews for local businesses, and 68% will only use a business rated four stars or more.",
      },
      {
        kind: "p",
        text: "Recency matters just as much. BrightLocal found 74% only care about reviews written in the last three months, and 47% will not use a business with fewer than 20 reviews.",
      },
      {
        kind: "p",
        text: "So your website should show recent reviews with dates, the town, and the job type \u2014 \"roof replacement, finished last month\" beats a wall of undated five-star quotes. Link each review back to your Google profile so the homeowner can verify it in one tap.",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the job is finished, while the new roof is still the best thing on the street.",
      },
      { kind: "h2", text: "Should a roofing website show prices?" },
      {
        kind: "p",
        text: "Yes \u2014 guidance, not a fake fixed quote. In the same Roofing Contractor 2026 survey, 65% of homeowners said they are more likely to call a roofer whose website shows pricing.",
      },
      {
        kind: "p",
        text: "A roof cannot be priced honestly without seeing it, and homeowners know that. What they want is a starting point: what a repair visit covers, what drives replacement cost up or down (size, pitch, layers to remove, material), and what the free inspection includes.",
      },
      {
        kind: "p",
        text: "That honesty filters out pure price-shoppers and reassures serious buyers. It also stops the first call from becoming an awkward \"so\u2026 how much?\" with no context.",
      },
      { kind: "h2", text: "What proof makes a homeowner trust a roofing company?" },
      {
        kind: "p",
        text: "When homeowners in the 2026 survey had to choose between two roofers, 46% said proven experience and roofing-specific certifications decided it. Trust is the product; the roof is what gets installed after trust is earned.",
      },
      {
        kind: "p",
        text: "Your website should therefore show, above the fold or one tap away:",
      },
      {
        kind: "list",
        items: [
          "Licence and insurance details \u2014 number, coverage, and where you are allowed to work.",
          "Manufacturer certifications you actually hold, with the badge and what it means for the warranty.",
          "Real photos of your own finished roofs, labelled by town and material \u2014 never stock photos passed off as your work.",
          "Years in business and jobs completed, only if the numbers are real and checkable.",
          "Written warranty terms in plain words: what is covered, for how long, and what voids it.",
        ],
      },
      {
        kind: "callout",
        text: "If a homeowner cannot verify you in two minutes, they will not trust you with the most expensive surface of their house.",
      },
      { kind: "h2", text: "Generic Template vs. Custom Roofing Website" },
      {
        kind: "list",
        items: [
          "First screen on a phone \u2014 Generic template site: Logo, slider, \"Welcome\". Custom roofing website: Roofing + town, call button, rating.",
          "Pricing \u2014 Generic template site: Hidden until a sales visit. Custom roofing website: Honest guidance + what drives cost.",
          "Reviews \u2014 Generic template site: Old, undated quotes. Custom roofing website: Recent, dated, linked to Google.",
          "Proof \u2014 Generic template site: Stock roof photos. Custom roofing website: Your roofs, licence, certifications.",
          "Booking an inspection \u2014 Generic template site: Contact form only. Custom roofing website: Tap-to-call + short inspection form.",
          "Storm damage \u2014 Generic template site: Not mentioned. Custom roofing website: Clear next steps after a storm.",
        ],
      },
      {
        kind: "p",
        text: "A template is not automatically bad \u2014 but it is built for every business, so it answers no roofing question well. A custom site is built around the three searches above and the proof homeowners actually check.",
      },
      { kind: "h2", text: "How should a roofing website handle storm damage searches?" },
      {
        kind: "p",
        text: "After hail or high wind, searches spike and homeowners are anxious about leaks, tarps, and insurance paperwork. A dedicated storm section should explain, in order: make the home safe, document the damage with photos, book an inspection, and what you will check on the roof.",
      },
      {
        kind: "p",
        text: "Be careful with insurance claims. Explain that you can document damage and provide a written report, but never promise that an insurer will pay \u2014 that decision is theirs, and a promise you cannot keep destroys trust.",
      },
      {
        kind: "callout",
        text: "After a storm, the roofer who explains the next three steps calmly wins the call over the one who only shouts \"free inspection.\"",
      },
      { kind: "h2", text: "7-step checklist: is your roofing website ready to get calls?" },
      {
        kind: "list",
        items: [
          "First screen: roofing, your town or service area, star rating, and a tap-to-call button visible without scrolling.",
          "Separate sections for repair, replacement, and storm damage, each with its own next step.",
          "Pricing guidance with the factors that move the final quote.",
          "Licence, insurance, and certifications shown where a homeowner can verify them.",
          "Recent reviews (last three months) with dates, towns, and a link to Google.",
          "Real project photos of your own roofs, labelled by place and material.",
          "Fast on a phone: compressed images and a short inspection form \u2014 name, phone, address, problem. Nothing more.",
        ],
      },
      {
        kind: "p",
        text: "If two or more of these are missing, your website is probably sending ready-to-book homeowners to a competitor. Our guide on how homeowners find a contractor online (https://craftlogic.live/blog/how-homeowners-find-a-contractor-online-in-2026) covers the search side, and getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the profile that sends people to your site.",
      },
      {
        kind: "p",
        text: "You can see how we build service-business websites in our work (https://craftlogic.live/work), and what is included on our services section (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "What is the fastest way to fix a roofing website that gets no calls?" },
      {
        kind: "p",
        text: "Start with the first screen and the proof, not a full redesign. Add the call button, the rating, the licence details, and three recent reviews \u2014 then measure inspection calls for a month before changing anything else.",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build custom websites for service businesses that need calls, not just visits. Claim a Free Homepage Preview at https://craftlogic.live or write to info@craftlogic.live \u2014 you see your new homepage design before paying anything. Tell us your budget and we will shape the right plan around it. The exact all-inclusive plan is agreed after you approve the design.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Do roofing companies really need a website if they have a Google profile?",
      },
      {
        kind: "p",
        text: "Yes. The profile wins the search click, but homeowners then check your website for pricing guidance, licence proof, and recent work before calling. A weak or missing website sends that ready-to-book homeowner to the next roofer.",
      },
      {
        kind: "p",
        text: "Should a roofing website show exact prices?",
      },
      {
        kind: "p",
        text: "Show guidance, not a fixed quote you cannot honour sight-unseen. Explain what a repair visit covers and which factors move a replacement quote \u2014 65% of homeowners in Roofing Contractor's 2026 survey said pricing on the website makes them more likely to call.",
      },
      {
        kind: "p",
        text: "How many reviews does a roofing company need?",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 survey found 47% of consumers will not use a business with fewer than 20 reviews, and 74% only care about reviews from the last three months. Aim for a steady flow of recent, dated reviews rather than one old burst.",
      },
      {
        kind: "p",
        text: "What should a roofing homepage show first?",
      },
      {
        kind: "p",
        text: "Roofing, your service area, your star rating, and a tap-to-call button \u2014 all visible on a phone without scrolling. Licence and insurance details, recent reviews, and real photos of your finished roofs should be one tap away.",
      },
    ],
  },
  {
    slug: "how-hvac-website-gets-calls",
    title: "How an HVAC Website Gets More Service Calls in 2026",
    description: "An HVAC website that answers fast wins the emergency call. See the pages, proof and booking steps that turn local searches into service calls today.",
    date: "December 17, 2026",
    published: "2026-12-17",
    readTime: "5 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "When a furnace stops on a freezing night, the homeowner does not browse \u2014 they search \"furnace repair near me\" on their phone and call one of the first companies that looks trustworthy. If your HVAC website does not answer fast, that emergency call goes to your competitor.",
      },
      {
        kind: "image",
        src: "/blog-images/how-hvac-website-gets-calls.jpg",
        alt: "Modern HVAC condenser unit beside a warm suburban home on a frosty winter evening",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "In an emergency, the homeowner is not choosing the best company. They are choosing the first company that looks safe and easy to call.",
      },
      { kind: "h2", text: "What do homeowners search before calling an HVAC company?" },
      {
        kind: "p",
        text: "Almost every HVAC job starts with one of three searches. Your website should be built around them, in this order:",
      },
      {
        kind: "list",
        items: [
          "Emergency repair: \"AC repair near me,\" \"furnace not working,\" \"emergency HVAC service\" \u2014 urgent, on a phone, ready to call now.",
          "Replacement and installation: \"new furnace cost,\" \"heat pump installation,\" \"AC replacement quote\" \u2014 comparing prices, warranties, and trust.",
          "Maintenance: \"HVAC tune-up,\" \"furnace service,\" \"maintenance plan\" \u2014 planned work that fills your quiet seasons.",
        ],
      },
      {
        kind: "p",
        text: "Each search needs its own clear page. One generic \"Services\" page cannot answer an emergency caller and a careful replacement buyer at the same time.",
      },
      { kind: "h2", text: "What should the first screen of an HVAC website show?" },
      {
        kind: "p",
        text: "The first screen on a phone decides the call. Before scrolling, the visitor must see four things:",
      },
      {
        kind: "list",
        items: [
          "What you do and where: \"Heating & Cooling Repair in [Your Town]\" \u2014 not a slogan, not just a logo.",
          "A tap-to-call button that stays visible, with your real phone number.",
          "Proof you are real: star rating, review count, licence number, and \"insured\" if true.",
          "How fast you can come: same-day or emergency availability, stated honestly.",
        ],
      },
      {
        kind: "p",
        text: "If any of these is missing, the visitor taps the next company instead.",
      },
      {
        kind: "callout",
        text: "Test your own homepage on your phone. If a stranger cannot call you within five seconds of opening it, the page is costing you jobs.",
      },
      { kind: "h2", text: "Why does every HVAC service need its own page?" },
      {
        kind: "p",
        text: "Google ranks pages, not businesses. A dedicated page for furnace repair can match \"furnace repair near me\" in a way a general homepage never will.",
      },
      {
        kind: "p",
        text: "Each service page should answer the questions a homeowner asks before calling:",
      },
      {
        kind: "list",
        items: [
          "Warning signs: \"Furnace blowing cold air? Short-cycling? Strange noises?\"",
          "What the visit includes: diagnosis first, options explained, price approved before work starts.",
          "How pricing works: the diagnostic fee, and what drives the final cost.",
          "Brands you service and the warranty you actually offer, in plain words.",
          "One clear next step: call button plus a short booking form.",
        ],
      },
      {
        kind: "p",
        text: "Do the same for AC repair, heat pumps, ductless mini-splits, and maintenance plans. Every service page is another door into your business from Google.",
      },
      { kind: "h2", text: "How do reviews and proof turn visitors into calls?" },
      {
        kind: "p",
        text: "Homeowners are letting a stranger into their home and trusting them with expensive equipment. Reviews and proof remove that fear faster than any sales line.",
      },
      {
        kind: "p",
        text: "Show recent, dated Google reviews on your service pages \u2014 matched to that service where possible. Ask for the review the same day, while the house is warm again and the customer is grateful.",
      },
      {
        kind: "callout",
        text: "Ask for the review before your technician leaves, with a direct link by text. A happy customer today is a five-star review today; next week, they have forgotten.",
      },
      {
        kind: "p",
        text: "Alongside reviews, show your licence number, insurance, years in business, and real photos of your own vans, team, and finished installs. Stock photos of smiling models prove nothing \u2014 homeowners can tell.",
      },
      { kind: "h2", text: "Generic Template vs. Custom HVAC Website" },
      {
        kind: "list",
        items: [
          "First screen on a phone \u2014 Generic template site: Logo, slider, \"Welcome\". Custom HVAC website: Heating/cooling + town, call button, rating.",
          "Emergency repair \u2014 Generic template site: Buried in a services list. Custom HVAC website: Dedicated page, same-day info up top.",
          "Pricing \u2014 Generic template site: Hidden until a sales visit. Custom HVAC website: Diagnostic fee + what drives cost.",
          "Reviews \u2014 Generic template site: Old, undated quotes. Custom HVAC website: Recent, dated, linked to Google.",
          "Proof \u2014 Generic template site: Stock photos. Custom HVAC website: Your vans, licence, real installs.",
          "Booking \u2014 Generic template site: Long contact form. Custom HVAC website: Tap-to-call + short booking form.",
          "Maintenance plans \u2014 Generic template site: Not mentioned. Custom HVAC website: Clear plan page that fills slow seasons.",
        ],
      },
      {
        kind: "p",
        text: "A template is built for every business, so it answers no HVAC question well. A custom site is built around the three searches above and the proof homeowners actually check.",
      },
      { kind: "h2", text: "How should an HVAC website handle maintenance plans?" },
      {
        kind: "p",
        text: "Emergency calls are profitable but unpredictable. Maintenance plans smooth out your year: tune-ups in spring and autumn, priority booking, and customers who call you first when a system finally dies.",
      },
      {
        kind: "p",
        text: "Give the plan its own page. State exactly what is included, what it costs, how booking works, and how to cancel \u2014 no fine-print surprises.",
      },
      {
        kind: "p",
        text: "A customer on a maintenance plan is a replacement job you have already half-won. When their furnace fails in five years, they will not search Google. They will call you.",
      },
      { kind: "h2", text: "What makes homeowners trust an HVAC quote?" },
      {
        kind: "p",
        text: "Replacement is the biggest purchase most homeowners make after the house itself. Your website should explain, before the visit, what a fair quote from you includes:",
      },
      {
        kind: "list",
        items: [
          "A proper sizing check for the home, not a guess from the old unit's label.",
          "Written, itemised pricing: equipment model, labour, permits, and warranty terms.",
          "What is excluded, stated plainly, so there are no surprises later.",
          "Warranty in writing: parts, labour, and what voids each one.",
        ],
      },
      {
        kind: "p",
        text: "Companies that explain this online win the careful buyers \u2014 the ones who compare three quotes and choose the most professional, not just the cheapest.",
      },
      {
        kind: "callout",
        text: "Never promise a fixed replacement price online without seeing the home. Honest guidance plus a clear process builds more trust than a low number you cannot honour.",
      },
      { kind: "h2", text: "How fast must an HVAC website load on a phone?" },
      {
        kind: "p",
        text: "Emergency searches happen on phones, often on weak connections, with a cold house behind them. If your page takes more than a few seconds to show a phone number, a large share of visitors leave before it appears.",
      },
      {
        kind: "p",
        text: "Keep pages light: compressed images, no heavy sliders, and the call button visible immediately. Speed is not a technical detail \u2014 for an HVAC company, load speed is literally how many emergency calls you receive. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) explains what slow pages cost you, and our post on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the profile that sends people to your site.",
      },
      {
        kind: "p",
        text: "You can see how we approach fast, call-first pages in our work (https://craftlogic.live/work), and the full range of our services (https://craftlogic.live/#services) for local service companies.",
      },
      { kind: "h2", text: "Your 7-step HVAC website checklist" },
      {
        kind: "list",
        items: [
          "First screen: service + town, tap-to-call, rating, availability \u2014 visible without scrolling.",
          "One page per service: AC repair, furnace repair, heat pumps, mini-splits, maintenance.",
          "One page per main town you genuinely serve, with real local detail.",
          "Pricing guidance: diagnostic fee and what drives replacement cost.",
          "Proof everywhere: recent reviews, licence, insurance, real photos.",
          "Short booking form: name, phone, town, and the problem \u2014 nothing more.",
          "Maintenance plan page with clear inclusions, price, and cancellation terms.",
        ],
      },
      {
        kind: "p",
        text: "Work through this list and your website stops being an online brochure. It becomes the person who answers the phone at 11 p.m. \u2014 calmly, clearly, and before your competitor does.",
      },
      { kind: "h2", text: "Get a free homepage preview before you pay anything" },
      {
        kind: "p",
        text: "If your HVAC website is not bringing in service calls, you do not need to guess what a better one would look like. Claim a Free Homepage Preview at https://craftlogic.live \u2014 see your new homepage design first, and only decide after you have seen it. Tell us your budget and we will shape the right plan around it. The exact all-inclusive plan is agreed after you approve the design.",
      },
      {
        kind: "p",
        text: "Prefer to talk first? Reach out at info@craftlogic.live and tell us your town and your main services. No pressure, no obligation \u2014 just a clear look at what your website could be doing for your business.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How much does an HVAC website cost?",
      },
      {
        kind: "p",
        text: "It depends on how many service and town pages you need and whether you want online booking. With CRAFTLOGIC, the honest way is design first: see a free homepage preview, approve the direction, then get one exact all-inclusive quote with no hidden costs.",
      },
      {
        kind: "p",
        text: "Do I need a website if I have a Google Business Profile?",
      },
      {
        kind: "p",
        text: "Yes. Your Google profile gets you seen in the map results, but homeowners still check your website before trusting you with an emergency call or a replacement quote. The profile brings the click; the website wins the call.",
      },
      {
        kind: "p",
        text: "How long does it take for an HVAC website to bring in calls?",
      },
      {
        kind: "p",
        text: "Emergency and repair pages can start helping as soon as Google indexes them, usually within days to a few weeks. Rankings for competitive town searches build over months of reviews, fresh photos, and consistent pages \u2014 no honest company can guarantee position one.",
      },
      {
        kind: "p",
        text: "What is the most important page on an HVAC website?",
      },
      {
        kind: "p",
        text: "For most companies, the emergency repair page for your main town. It matches the highest-urgency search, where the homeowner calls immediately \u2014 so it needs the call button, rating, licence, and availability visible in the first screen.",
      },
    ],
  },
  {
    slug: "how-accounting-website-gets-clients",
    title: "How an Accounting Website Gets Tax Clients in 2026",
    description: "An accounting website that shows services, price guidance and online booking turns tax-season searches into booked clients before the January rush.",
    date: "December 18, 2026",
    published: "2026-12-18",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "In the United States alone, \"tax preparation near me\" is searched about 90,500 times a month on average, and it climbs far higher from January to March (Google search volumes via DataForSEO, checked October\u2013November 2026). If your accounting website is not ready before that wave, those clients book with the firm that is.",
      },
      {
        kind: "image",
        src: "/blog-images/how-accounting-website-gets-clients.jpg",
        alt: "Modern accounting firm desk with laptop charts, tax folders and calculator in navy and teal light",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Tax season does not start when the first client walks in. It starts in December, when smart firms fix their website and booking before the January searches arrive.",
      },
      { kind: "h2", text: "What do people search before choosing an accountant?" },
      {
        kind: "p",
        text: "Almost every new accounting client starts with one of three searches. Your website should be built around them, in this order:",
      },
      {
        kind: "list",
        items: [
          "Urgent tax help: \"tax preparation near me,\" \"tax accountant near me,\" \"CPA near me\" \u2014 a deadline is close, they are on a phone, and they want someone licensed nearby.",
          "Business support: \"accountant for small business,\" \"bookkeeping services near me,\" \"payroll services\" \u2014 an owner comparing firms for monthly help, usually more carefully.",
          "Price and trust checks: \"how much does an accountant cost,\" plus your firm name after a referral \u2014 they are checking whether you look real, qualified, and fairly priced.",
        ],
      },
      {
        kind: "p",
        text: "Each search needs a clear answer on your site. One generic \"Services\" page cannot answer an urgent tax filer and a careful business owner at the same time.",
      },
      { kind: "h2", text: "Why do referred clients still check your website first?" },
      {
        kind: "p",
        text: "Referrals still bring most accounting clients \u2014 TaxDome's 2025 survey of 353 US businesses found 58% found their accountant through a referral, with online search second at 17%. But a referred prospect almost always Googles your firm name before calling.",
      },
      {
        kind: "p",
        text: "That one check decides the outcome. If they find a clear website with real reviews, named services, and an easy booking button, the referral becomes a client. If they find a thin page, no prices, and no way to book, they quietly try the next name.",
      },
      {
        kind: "callout",
        text: "Your website does not replace referrals. It protects them \u2014 it is the proof a referred client checks before they trust you with their money.",
      },
      { kind: "h2", text: "What should the first screen of an accounting website show?" },
      {
        kind: "p",
        text: "The first screen on a phone decides whether the visitor stays. Before scrolling, they must see four things:",
      },
      {
        kind: "list",
        items: [
          "Who you help and where: \"Tax & Bookkeeping for Small Businesses in [Your Town]\" \u2014 not a slogan, not just a logo.",
          "Whether you are taking new clients: say it plainly, with the season named, for example \"Now booking 2027 tax season appointments.\"",
          "Proof you are qualified: CPA or enrolled-agent credentials, years in practice, and your real Google star rating.",
          "One easy next step: a visible \"Book a Consultation\" button, plus your phone number.",
        ],
      },
      {
        kind: "p",
        text: "If any of these is missing, the visitor taps back to Google and tries the next firm.",
      },
      { kind: "h2", text: "Why does every accounting service need its own page?" },
      {
        kind: "p",
        text: "Google ranks pages, not firms. A dedicated page for small-business tax returns can match that exact search in a way a general homepage never will.",
      },
      {
        kind: "p",
        text: "Each service page should answer the questions a client asks before booking:",
      },
      {
        kind: "list",
        items: [
          "Who it is for: sole traders, limited companies, landlords, e-commerce sellers \u2014 name your real client types.",
          "What is included: the return, the meeting, the deadline reminders, the document checklist.",
          "How pricing works: a starting price or honest range, and what makes the final fee higher or lower.",
          "How you work: secure document upload, online meetings, response times \u2014 in plain words.",
          "One clear next step: the same booking button on every page.",
        ],
      },
      {
        kind: "p",
        text: "Do the same for bookkeeping, payroll, and business tax. Every service page is another door into your firm from Google, and it is also the page a referred client lands on to confirm you do exactly what they need. Our guide on how to get more customers from Google (https://craftlogic.live/blog/how-to-get-more-customers-from-google) explains how these pages work together.",
      },
      { kind: "h2", text: "How does online booking turn searches into clients?" },
      {
        kind: "p",
        text: "Tax clients sort their paperwork at night, not during your office hours. GetApp's 2025 survey found 67% of consumers prefer booking online over calling \u2014 so a phone-only firm loses the after-hours client every single evening.",
      },
      {
        kind: "p",
        text: "A good booking flow is short: pick a service, pick a time, leave a name and email, get a confirmation. Then send one friendly reminder with a document checklist, so the first meeting is productive instead of a chase for missing papers.",
      },
      {
        kind: "callout",
        text: "Every extra field on your booking form costs you clients. Ask for the minimum now; collect the details after the appointment is confirmed.",
      },
      { kind: "h2", text: "What should an accounting firm show about price?" },
      {
        kind: "p",
        text: "Price silence is expensive. In a 2026 check of 307 CPA firm homepages, only about 2% showed any price at all \u2014 yet \"how much does it cost\" is one of the first questions every new client asks.",
      },
      {
        kind: "p",
        text: "You do not need a fixed price for every case. A starting point or a typical range, with one line on what changes it, is enough to build trust and filter out the wrong enquiries. The firms that hide price completely look expensive even when they are not.",
      },
      { kind: "h2", text: "Generic Template vs. Client-Ready Accounting Website" },
      {
        kind: "list",
        items: [
          "First screen \u2014 Generic template site: Logo and slogan. Client-ready accounting website: Who you help, town, \"taking new clients,\" booking button.",
          "Services \u2014 Generic template site: One long list. Client-ready accounting website: One page per service, written for that client type.",
          "Price \u2014 Generic template site: Hidden completely. Client-ready accounting website: Starting price or honest range.",
          "Booking \u2014 Generic template site: \"Call us\" only. Client-ready accounting website: Online booking, confirmation, document checklist.",
          "Proof \u2014 Generic template site: Stock photos. Client-ready accounting website: Real reviews, credentials, named team.",
          "Google profile \u2014 Generic template site: Unclaimed or empty. Client-ready accounting website: Complete profile, fresh reviews, correct hours.",
        ],
      },
      {
        kind: "p",
        text: "The right column is not decoration. It is the difference between a search that becomes a booked consultation and one that becomes your competitor's client. The same applies to your Google profile \u2014 see how a complete Google Business Profile brings more calls (https://craftlogic.live/blog/google-business-profile-more-calls).",
      },
      { kind: "h2", text: "Your December checklist before tax season" },
      {
        kind: "list",
        items: [
          "Update the homepage first screen \u2014 who you help, where, taking new clients, booking button.",
          "Check every service page \u2014 client type, what is included, price guidance, booking button.",
          "Test booking on your own phone at night, like a real client would.",
          "Complete your Google Business Profile \u2014 services, hours, photos, and reply to every review.",
          "Ask recent happy clients for a review now, while the season is quiet.",
          "Publish one helpful tax-deadline post so Google sees a living, current firm.",
        ],
      },
      {
        kind: "callout",
        text: "Finish this list in December and January works for you. Start it in February and you are fixing the boat during the flood.",
      },
      { kind: "h2", text: "How CRAFTLOGIC builds accounting websites" },
      {
        kind: "p",
        text: "We build fast, mobile-first websites for professional firms \u2014 clear service pages, honest price guidance, online booking, and local SEO structure that helps Google understand exactly who you serve. You can see examples in our work (https://craftlogic.live/work) and the full list on our services (https://craftlogic.live/#services).",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or write to info@craftlogic.live before paying anything. You see your new homepage design first, approve it, and only then decide. Tell us your budget and we will shape the right plan around it. No hidden costs.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do accounting firms get new clients in 2026?",
      },
      {
        kind: "p",
        text: "Mostly through referrals, but referred clients check your website and Google reviews before calling. A clear website with named services, price guidance, and online booking turns both referrals and Google searches into booked consultations.",
      },
      {
        kind: "p",
        text: "What should an accounting firm website include?",
      },
      {
        kind: "p",
        text: "A first screen naming who you help and where, one page per service, starting prices or ranges, real reviews and credentials, and online booking with a document checklist. A complete Google Business Profile completes the picture.",
      },
      {
        kind: "p",
        text: "When should an accountant update their website for tax season?",
      },
      {
        kind: "p",
        text: "In December, before January searches climb. Tax-related searches peak from January to March, so booking, service pages, and reviews should already be finished when that wave arrives.",
      },
      {
        kind: "p",
        text: "Should accountants show prices on their website?",
      },
      {
        kind: "p",
        text: "Yes \u2014 at least a starting price or typical range. It builds trust, answers the client's first question, and filters out enquiries that were never a fit, while the exact fee is still confirmed after a consultation.",
      },
    ],
  },
  {
    slug: "how-auto-repair-website-gets-calls",
    title: "How an Auto Repair Website Gets More Calls in 2026",
    description: "An auto repair website with honest price guidance, recent reviews and easy online booking turns 'mechanic near me' searches into booked jobs in 2026.",
    date: "December 19, 2026",
    published: "2026-12-19",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "In the United States, \"mechanic near me\" is searched about 673,000 times a month, and \"auto repair near me\" adds roughly 450,000 more (Google search volumes via DataForSEO, checked November\u2013December 2026). An auto repair website that proves honesty in the first screen turns those worried searches into booked jobs \u2014 the shop that hides its prices loses the car to the shop that does not.",
      },
      {
        kind: "image",
        src: "/blog-images/how-auto-repair-website-gets-calls.jpg",
        alt: "Modern auto repair workshop with a car on a lift, tools and a smartphone showing a call and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Drivers do not fear the repair. They fear the bill they cannot predict. Your website's first job is to remove that fear before they call.",
      },
      { kind: "h2", text: "What do drivers search before choosing a mechanic?" },
      {
        kind: "p",
        text: "Most drivers search the problem, not your shop name. Your website should be built around the three searches they actually make:",
      },
      {
        kind: "list",
        items: [
          "Urgent help nearby: \"mechanic near me,\" \"auto repair near me\" \u2014 a warning light is on, the car will not start, and they are on a phone looking for someone open and close.",
          "A named repair: \"brake repair near me\" alone is about 74,000 US searches a month, with transmission, AC and starter searches behind it. They want to know if you do that job and what it may cost.",
          "Trust and price checks: your shop name after a referral, plus \"how much does brake repair cost\" \u2014 they are checking whether you look honest before handing over the keys.",
        ],
      },
      {
        kind: "p",
        text: "One generic \"Services\" page cannot answer all three. Each search needs its own clear page, or Google shows a competitor whose page matches the question exactly.",
      },
      { kind: "h2", text: "Why do reviews decide the call before your website does?" },
      {
        kind: "p",
        text: "BrightLocal's 2026 Local Consumer Review Survey found 97% of consumers read reviews for local businesses, 47% will not use a business with fewer than 20 reviews, and 74% only care about reviews from the last three months. After reading positive reviews, 54% go on to check the business's website.",
      },
      {
        kind: "p",
        text: "That order matters. The review earns the click; your website must then confirm the promise. If the reviews say \"honest, fair price\" but your site shows no prices, no estimate process and no booking button, the driver hesitates \u2014 and hesitation sends them back to the map.",
      },
      {
        kind: "callout",
        text: "Ask for the review when the keys go back, while the relief is fresh. Never offer a discount for it \u2014 Google does not allow rewarded reviews.",
      },
      {
        kind: "p",
        text: "Our guide on how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows the honest way to build that review count, and getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the map listing those reviews sit on.",
      },
      { kind: "h2", text: "What should the first screen of an auto repair website show?" },
      {
        kind: "p",
        text: "The first screen on a phone decides whether the driver stays. Before scrolling, they must see four things:",
      },
      {
        kind: "list",
        items: [
          "What you fix and where: \"Auto Repair, Brakes & Diagnostics in [Your Town]\" \u2014 not a slogan, not just a logo.",
          "Whether you can take the car: today's hours, same-day or next-day availability if true, and a loaner or shuttle note if you offer one.",
          "Proof you are honest: your real Google star rating and review count, certifications, and warranty on parts and labour if you give one.",
          "One easy next step: a tap-to-call number and a \"Book a Service\" button that a thumb can reach.",
        ],
      },
      {
        kind: "p",
        text: "If any of these is missing, the driver taps back to Google and calls the next shop on the map.",
      },
      { kind: "h2", text: "Why does every repair need its own page?" },
      {
        kind: "p",
        text: "Google ranks pages, not workshops. A dedicated brake-repair page can match \"brake repair near me\" in a way a general homepage never will.",
      },
      {
        kind: "p",
        text: "Each repair page should answer the questions a driver asks before booking:",
      },
      {
        kind: "list",
        items: [
          "The symptoms: squealing, grinding, a soft pedal \u2014 in the words drivers use, not workshop jargon.",
          "What the job includes: inspection, parts, labour, and what could change the final price.",
          "Honest price guidance: a starting price or a realistic range, and what makes one car cost more than another.",
          "How long it takes: same day, overnight, or while-you-wait \u2014 say it plainly.",
          "One clear next step: the same call and booking buttons on every page.",
        ],
      },
      {
        kind: "callout",
        text: "A price range with honest conditions beats \"call for a quote\" every time. Drivers read silence about price as a warning, not as professionalism.",
      },
      { kind: "h2", text: "How does a written-estimate promise win the job?" },
      {
        kind: "p",
        text: "The deepest fear in auto repair is authorising one job and being billed for three. A simple promise on your website removes it: \"We inspect first, send you a written estimate with photos, and no work starts until you approve it.\"",
      },
      {
        kind: "p",
        text: "Show the process in three steps \u2014 inspect, estimate, approve \u2014 and keep the promise in the workshop.",
      },
      { kind: "h2", text: "Online booking or tap-to-call: which brings more jobs?" },
      {
        kind: "p",
        text: "Both, for different jobs. Fixed services like oil changes, inspections and tyre fitting can be booked directly with a date and time. Unknown faults \u2014 a noise, a warning light, a car that will not start \u2014 need a diagnosis request that your team confirms by phone.",
      },
      {
        kind: "list",
        items: [
          "Oil change, inspection, tyres \u2014 Best next step: Book a time online. Why it works: Fixed job, fixed time, no phone tag.",
          "Brakes squealing, AC not cold \u2014 Best next step: Repair page + booking request. Why it works: Price guidance first, then a confirmed slot.",
          "Warning light, strange noise \u2014 Best next step: Tap-to-call or diagnosis form. Why it works: The job is unknown until you inspect it.",
          "Car will not start \u2014 Best next step: Tap-to-call + towing note. Why it works: Urgent, emotional, needs a human fast.",
        ],
      },
      {
        kind: "p",
        text: "A short form asking for the car model, the symptom and a preferred day captures the evening searcher who will never call during your opening hours.",
      },
      { kind: "h2", text: "What should an auto repair website fix first? A 7-step checklist" },
      {
        kind: "list",
        items: [
          "First screen: services, town, hours, rating, tap-to-call and booking \u2014 all before scrolling.",
          "Repair pages: one page each for brakes, diagnostics, AC, suspension and your other profitable jobs.",
          "Price guidance: starting prices or honest ranges on every repair page.",
          "Estimate promise: inspect, photo, written estimate, approval before work \u2014 stated on the homepage.",
          "Recent reviews: ask at key handover, reply to every review, show the rating on your site.",
          "Google Business Profile: correct categories, services, hours and real workshop photos.",
          "Speed on phones: most of these searches happen beside a broken car \u2014 a slow page loses the job.",
        ],
      },
      {
        kind: "p",
        text: "You can see how we build sites like this in our portfolio (https://craftlogic.live/work), and the full list of what we offer is on our services page (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "How much does an auto repair website cost?" },
      {
        kind: "p",
        text: "A focused workshop website with repair pages, booking and review proof is a small-business project, not an enterprise build. At CRAFTLOGIC, the full plan is agreed before work begins \u2014 no hourly meter, no surprise extras. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "The honest test is simple: if the site brings even a few extra brake, AC or diagnostic jobs a month from searches you currently lose, it pays for itself quickly. If it does not, no design award will save it.",
      },
      {
        kind: "callout",
        text: "Judge a workshop website by booked cars, not by how it looks in a portfolio. Calls, booking requests and estimate approvals are the numbers that matter.",
      },
      { kind: "h2", text: "Your next step: see your homepage before you pay" },
      {
        kind: "p",
        text: "If drivers in your town search \"mechanic near me\" and find your competitors first, start with proof, not promises. Claim a Free Homepage Preview at https://craftlogic.live or write to info@craftlogic.live \u2014 you see exactly how your new homepage would look and what it would say before paying anything.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get my auto repair shop found on Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile with the right categories, services, hours and real photos, then build one website page per repair you want more of. Recent reviews matter most: BrightLocal's 2026 survey found 47% of consumers will not use a business with fewer than 20 reviews.",
      },
      {
        kind: "p",
        text: "Should an auto repair website show prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 starting prices or honest ranges, with the conditions that change the final bill. Drivers fear an unpredictable bill more than the repair itself, so price guidance plus a written-estimate promise wins calls that \"call for a quote\" loses.",
      },
      {
        kind: "p",
        text: "Does my workshop need online booking?",
      },
      {
        kind: "p",
        text: "For fixed jobs like oil changes and inspections, online booking captures evening searchers who never call. For unknown faults, offer a short diagnosis-request form and tap-to-call instead, and confirm the slot by phone.",
      },
      {
        kind: "p",
        text: "How many reviews does an auto repair shop need?",
      },
      {
        kind: "p",
        text: "More than 20 is the floor, at 4 stars or higher, with fresh reviews from the last three months. Ask every happy customer at key handover and reply to each review \u2014 never offer a discount in exchange for one.",
      },
    ],
  },
  {
    slug: "how-chiropractor-website-gets-bookings",
    title: "How a Chiropractor Website Gets More Bookings in 2026",
    description: "A chiropractor website with clear first-visit pricing, insurance answers and online booking turns 'chiropractor near me' searches into booked patients.",
    date: "December 20, 2026",
    published: "2026-12-20",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "In the United States, \"chiropractor near me\" is searched about 246,000 times a month (Semrush US volume data, July 2026), and \"walk in chiropractor near me\" adds roughly 9,900 more. A chiropractor website that answers the first-visit questions \u2014 what happens, what it costs, whether you take their insurance \u2014 turns that pain-driven search into a booked appointment.",
      },
      {
        kind: "image",
        src: "/blog-images/how-chiropractor-website-gets-bookings.jpg",
        alt: "Modern chiropractic clinic room with an adjustment table, spine model and a smartphone showing a booking calendar and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A new patient is not choosing a treatment. They are choosing who to trust with their back. Your website's first job is to make that trust easy.",
      },
      { kind: "h2", text: "What do patients search before booking a chiropractor?" },
      {
        kind: "p",
        text: "Most patients search in three ways, and each one needs a different page on your website:",
      },
      {
        kind: "list",
        items: [
          "Help nearby, now: \"chiropractor near me\" and \"walk in chiropractor near me\" \u2014 their neck or back hurts today, and they want someone close, open and bookable.",
          "A named problem: \"chiropractor for sciatica,\" \"back pain chiropractor,\" \"neck pain chiropractor\" \u2014 thousands of US searches a month between them. They want to know if you treat their exact problem.",
          "Cost and first visit: \"chiropractor cost\" and \"how much does a chiropractor cost\" together run about 7,300 US searches a month. They are deciding whether they can afford to start.",
        ],
      },
      {
        kind: "p",
        text: "One general \"Services\" page cannot answer all three. Google shows the clinic whose page matches the question, so each search needs its own clear page.",
      },
      { kind: "h2", text: "Why does trust decide the booking before treatment does?" },
      {
        kind: "p",
        text: "A Gallup-Palmer report found 37% of US adults said trust was the main reason people do not see a chiropractor, while 47% of adults who had not seen one in the past year said knowing more about what chiropractors do would make them more likely to go.",
      },
      {
        kind: "p",
        text: "A plain-English page explaining what a first visit includes, and what you will never promise, answers that fear before the phone call.",
      },
      {
        kind: "callout",
        text: "Never promise a cure on your website. Honest words about what care can and cannot do build more trust than any claim.",
      },
      { kind: "h2", text: "Why do reviews decide who gets the click?" },
      {
        kind: "p",
        text: "In December 2026, a study of Google Maps results in 30 US cities found the top three chiropractors had a median of about 181 reviews, against 97 for places four to twenty. BrightLocal's 2026 survey adds the patient side: 97% read reviews, 47% will not use a business with fewer than 20, and 74% only care about reviews from the last three months.",
      },
      {
        kind: "p",
        text: "After positive reviews, 54% check the website. Reviews earn the click; your site must confirm the promise with real photos, clear prices and easy booking.",
      },
      {
        kind: "p",
        text: "Our guide on how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows the honest way to build that count, and getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the map listing those reviews sit on.",
      },
      { kind: "h2", text: "What should the first screen of a chiropractor website show?" },
      {
        kind: "p",
        text: "Before scrolling on a phone, a patient in pain must see four things:",
      },
      {
        kind: "list",
        items: [
          "Who you help and where: \"Chiropractic Care for Back and Neck Pain in [Your Town]\" \u2014 not a slogan.",
          "How soon they can be seen: today's hours, same-day or next-day openings if true, and whether walk-ins are welcome.",
          "Proof you are trusted: your real Google rating and review count, plus your licence and qualifications.",
          "One easy next step: a \"Book a Visit\" button and a tap-to-call number a thumb can reach.",
        ],
      },
      {
        kind: "p",
        text: "If any of these is missing, the patient taps back to the map and books the next clinic.",
      },
      { kind: "h2", text: "Why does every condition need its own page?" },
      {
        kind: "p",
        text: "Google ranks pages, not clinics. A dedicated sciatica page can match \"chiropractor for sciatica\" in a way your homepage never will.",
      },
      {
        kind: "p",
        text: "Each condition page should answer, in plain words:",
      },
      {
        kind: "list",
        items: [
          "The symptoms patients recognise, written the way they describe them.",
          "What your care involves \u2014 assessment first, then the options you actually offer.",
          "What the first visit costs and whether insurance is accepted.",
          "How to book that specific appointment, with the same button on every page.",
        ],
      },
      {
        kind: "p",
        text: "Prenatal, sports, pediatric and auto-accident care are also searched by name \u2014 each deserves its own page if you offer it.",
      },
      {
        kind: "callout",
        text: "One clear page per condition and per patient group is the cheapest marketing a clinic can buy \u2014 it answers the exact words patients type.",
      },
      { kind: "h2", text: "How much does a first visit cost? Answer it on the page" },
      {
        kind: "p",
        text: "Cost silence loses patients. A simple new-patient page \u2014 what the first visit includes, how long it takes, what cash patients pay, which insurance plans you accept \u2014 gets read, and it gets calls from people who already know what to expect.",
      },
      {
        kind: "p",
        text: "You do not need a full price list for every visit. You need enough honesty that nobody fears a surprise bill at the front desk.",
      },
      { kind: "h2", text: "Online booking or tap-to-call: which fills the diary?" },
      {
        kind: "p",
        text: "Both \u2014 and here most clinics leave bookings on the table. In that December 2026 Maps study, only 23% of top-three chiropractors had a booking link on their profile.",
      },
      {
        kind: "list",
        items: [
          "Back pain today, wants to be seen fast \u2014 Best next step: Online booking with real openings. Why it works: Books in a minute, no phone tag.",
          "First visit, unsure what happens \u2014 Best next step: New-patient page + booking button. Why it works: Questions answered before they commit.",
          "Insurance question before booking \u2014 Best next step: Insurance page + tap-to-call. Why it works: A human confirms cover in one call.",
          "Evening searcher, clinic closed \u2014 Best next step: Booking form with preferred day. Why it works: Captures the patient who never calls.",
        ],
      },
      {
        kind: "p",
        text: "Our post on how a booking system saves hours every week (https://craftlogic.live/blog/how-a-booking-system-saves-hours-every-week) shows that diary in action; the same pattern works for other clinics \u2014 see how patients find a dentist online (https://craftlogic.live/blog/how-patients-find-a-dentist-online).",
      },
      { kind: "h2", text: "What should a chiropractor website fix first? A 7-step checklist" },
      {
        kind: "list",
        items: [
          "First screen: who you help, town, hours, rating, booking and tap-to-call \u2014 before scrolling.",
          "New-patient page: what the first visit includes, how long, what it costs, insurance accepted.",
          "Condition pages: sciatica, back pain, neck pain and your other common cases, one page each.",
          "Online booking: real openings patients can book at 9pm, plus a booking link on your Google profile.",
          "Recent reviews: ask when a patient tells you they feel better, reply to every review, show the rating.",
          "Google Business Profile: correct categories, services, hours and real clinic photos.",
          "Speed on phones: pain searches happen on phones \u2014 a slow page loses the booking.",
        ],
      },
      {
        kind: "p",
        text: "You can see how we build sites like this in our portfolio (https://craftlogic.live/work), and the full list of what we offer is on our services page (https://craftlogic.live/#services).",
      },
      { kind: "h2", text: "How much does a chiropractor website cost?" },
      {
        kind: "p",
        text: "A focused clinic website with condition pages, online booking and review proof is a small-business project, not an enterprise build. At CRAFTLOGIC, the full plan is agreed before work begins \u2014 no hourly meter, no surprise extras. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "If the site books even a few extra new patients a month, it pays for itself quickly \u2014 patients return weekly, then monthly, so one booking is worth far more than one visit.",
      },
      {
        kind: "callout",
        text: "Judge a clinic website by booked new patients, not by how it looks. Bookings, calls and review growth are the numbers that matter.",
      },
      { kind: "h2", text: "Your next step: see your homepage before you pay" },
      {
        kind: "p",
        text: "If patients in your town search \"chiropractor near me\" and find your competitors first, start with proof, not promises. Claim a Free Homepage Preview at https://craftlogic.live or write to info@craftlogic.live \u2014 you see exactly how your new homepage would look and what it would say before paying anything.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get my chiropractic clinic found on Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile with the right categories, services, hours and real photos, then build one website page per condition you treat. Reviews decide the map pack: a December 2026 study of 30 US cities found top-three chiropractors had a median of about 181 reviews.",
      },
      {
        kind: "p",
        text: "Should a chiropractor website show prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 at least the new-patient visit: what it includes, how long it takes, what cash patients pay and which insurance you accept. Cost searches run about 7,300 a month in the US, and silence about price reads as a warning, not professionalism.",
      },
      {
        kind: "p",
        text: "Does my clinic need online booking?",
      },
      {
        kind: "p",
        text: "Yes. Only 23% of top-three chiropractors in a December 2026 Maps study had a booking link, so a clinic that lets patients book real openings at 9pm wins the evening searcher competitors lose. Keep tap-to-call beside it for insurance questions.",
      },
      {
        kind: "p",
        text: "How many reviews does a chiropractic clinic need?",
      },
      {
        kind: "p",
        text: "More than 20 is the floor \u2014 BrightLocal's 2026 survey found 47% of consumers will not use a business below that \u2014 with fresh reviews from the last three months. Ask when a patient says they feel better, reply to each review, and never offer a reward for one.",
      },
    ],
  },
  {
    slug: "how-landscaping-website-gets-estimates",
    title: "How a Landscaping Website Gets Estimate Requests in 2026",
    description: "A landscaping website that shows finished yards, prices and reviews turns 'landscapers near me' searches into estimate requests. Here is how in 2026.",
    date: "December 21, 2026",
    published: "2026-12-21",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Landscaping near me\" gets about 120,000 searches a month in the US, according to Ahrefs figures reported in 2026 \u2014 yet the median landscaping company has only 7 Google reviews, and more than one in four has none at all (Home Service Base, October 2026). That gap is your opening.",
      },
      {
        kind: "p",
        text: "Homeowners are short of proof, not landscapers. A website showing finished yards, price guidance and recent reviews turns that search into an estimate request.",
      },
      {
        kind: "image",
        src: "/blog-images/how-landscaping-website-gets-estimates.jpg",
        alt: "Finished landscaped backyard with a stone paver patio, green lawn and garden lights at golden hour, a smartphone on a patio table showing an estimate request form and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Winter is when design work is booked. The company that looks ready in December gets the spring estimate calls.",
      },
      { kind: "h2", text: "How do homeowners find a landscaper near them?" },
      {
        kind: "p",
        text: "They search Google, look at the map pack of three businesses, then check reviews, photos and the website before calling. A referral still gets Googled first \u2014 the neighbour gives your name, and the homeowner checks your profile before the phone rings.",
      },
      {
        kind: "p",
        text: "Season matters too. US searches for \"landscapers near me\" rise about fivefold from December to April (Google Keyword Planner, pulled November 2026). Design and install work is planned months before the first shovel goes in.",
      },
      {
        kind: "p",
        text: "Your website's winter job: earn enough trust for an estimate request while your calendar still has room.",
      },
      { kind: "h2", text: "Why do landscaping websites fail to get estimate requests?" },
      {
        kind: "p",
        text: "Most fail in the same quiet ways. There is a homepage that says \"quality landscaping services,\" a gallery of stock photos, no prices, no service area, and a contact form that asks for everything except the job itself.",
      },
      {
        kind: "p",
        text: "The homeowner cannot tell three things: do you build patios or only mow lawns, do you work in their town, and roughly what will it cost? When those answers are missing, they call the next company.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 Local Consumer Review Survey found 47% of consumers won't use a business with fewer than 20 reviews, and 74% only care about reviews from the last three months. After good reviews, 54% go to the website. Your site is where the shortlist is decided.",
      },
      {
        kind: "callout",
        text: "A homeowner compares three landscapers in ten minutes. The one whose website answers first usually gets the estimate.",
      },
      { kind: "h2", text: "What should a landscaping website show first?" },
      {
        kind: "p",
        text: "Your first screen should say what you build, where you work, and how to ask for an estimate \u2014 in one glance on a phone. \"Patio, planting and garden design in [your towns]\" beats a vague slogan every time.",
      },
      {
        kind: "p",
        text: "Then show one finished yard, photographed well. Homeowners buy the yard they can picture themselves in.",
      },
      {
        kind: "p",
        text: "Add a clear estimate button that stays visible as they scroll. Every extra tap between interest and inquiry costs you jobs you never hear about.",
      },
      { kind: "h2", text: "Which pages does a landscaping website need to rank?" },
      {
        kind: "p",
        text: "One page for each service you actually sell. Patios, retaining walls, planting design, irrigation, lighting and lawn care are different searches, made by different buyers with different budgets.",
      },
      {
        kind: "p",
        text: "\"Landscape design near me\" alone gets about 15,000 searches a month in the US. A single generic services page cannot rank well for all of those searches at once.",
      },
      {
        kind: "p",
        text: "Each service page needs five to ten photos of your own finished work, the towns you serve, price guidance, and a short estimate form. That is also what Google and AI assistants quote when they recommend a local company.",
      },
      {
        kind: "callout",
        text: "One page per service, one page per town. Thin pages copied between towns help nobody \u2014 put real jobs on each one.",
      },
      { kind: "h2", text: "How much does landscaping cost? Answer it on your website" },
      {
        kind: "p",
        text: "Cost searches are buying searches. \"How much does landscaping cost\" and \"retaining wall cost\" each get about 2,200 searches a month, and \"paver patio cost\" about 1,200.",
      },
      {
        kind: "p",
        text: "You do not need a fixed price list. You need honest ranges and what moves the price: size, materials, access, drainage and finish. A homeowner who sees a range can decide whether to ask \u2014 and the ones who ask are qualified.",
      },
      {
        kind: "p",
        text: "Hiding every number does not protect your margin. It sends your best buyers to the competitor who answered.",
      },
      { kind: "h2", text: "Generic Template vs. Custom Landscaping Website" },
      {
        kind: "list",
        items: [
          "First screen \u2014 Generic template site: Slogan and stock photo. Custom landscaping website: Service, towns and estimate button.",
          "Project photos \u2014 Generic template site: A few mixed images. Custom landscaping website: Finished yards by service and town.",
          "Prices \u2014 Generic template site: \"Call for a quote\". Custom landscaping website: Honest ranges with cost drivers.",
          "Reviews \u2014 Generic template site: Hidden or missing. Custom landscaping website: Recent reviews beside each service.",
          "Estimate form \u2014 Generic template site: Name, email, message. Custom landscaping website: Job type, town, photos, timeline.",
          "Phone speed \u2014 Generic template site: Heavy gallery, slow load. Custom landscaping website: Compressed photos, fast on mobile.",
        ],
      },
      {
        kind: "p",
        text: "The difference is whether a homeowner can judge your work, area and price in one visit.",
      },
      { kind: "h2", text: "How do reviews and photos win the shortlist?" },
      {
        kind: "p",
        text: "Ask for the review at handover, with the finished yard in view. That is the moment the customer is happiest, and a review that names the project \u2014 a patio, a wall, a planting scheme \u2014 helps the next homeowner with the same job.",
      },
      {
        kind: "p",
        text: "Never offer a discount for a review, and never write one yourself. Google bans review gating and incentives, and fake reviews put your whole profile at risk.",
      },
      {
        kind: "p",
        text: "Reply to every review in your own words. A calm reply shows how you handle problems.",
      },
      {
        kind: "callout",
        text: "Ask every finished customer, on the day the job ends, with a direct link. Recent reviews beat a large old total.",
      },
      { kind: "h2", text: "What should your estimate form ask?" },
      {
        kind: "p",
        text: "Keep it short, but ask what you need to reply well: the job type, the town, rough size, timeline, and photos of the yard if they have them. Five fields is enough.",
      },
      {
        kind: "p",
        text: "Then reply fast, and say when you will visit. Homeowners usually ask two or three companies; the first clear, friendly reply often wins the site visit.",
      },
      {
        kind: "p",
        text: "Your form is part of your booking and inquiry system (https://craftlogic.live/blog/how-a-booking-system-saves-hours-every-week), not an afterthought. See how we build these on our services page (https://craftlogic.live/#services) and in our portfolio (https://craftlogic.live/work).",
      },
      { kind: "h2", text: "How does your Google Business Profile support the website?" },
      {
        kind: "p",
        text: "Your profile is what appears in the map pack, so it must match your website exactly: same name, same phone, same towns, same services. List every service you sell, not just \"landscaping.\"",
      },
      {
        kind: "p",
        text: "Add finished-project photos regularly, keep hours current, and link the profile to the right service page \u2014 not only the homepage. Our guide to getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers the full checklist.",
      },
      {
        kind: "p",
        text: "The same logic applies across the trades; our post on how homeowners find a contractor online (https://craftlogic.live/blog/how-homeowners-find-a-contractor-online-in-2026) shows why proof and speed decide the call. For reviews, read how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers).",
      },
      { kind: "h2", text: "Your 7-step winter checklist before spring searches rise" },
      {
        kind: "list",
        items: [
          "Say it plainly: service, towns and estimate button on the first screen.",
          "Photograph finished yards in good light, by service and by town.",
          "Build one page per service you want to sell more of.",
          "Publish price ranges and what changes the final cost.",
          "Ask for reviews at handover and reply to every one.",
          "Shorten the estimate form to job, town, size, timeline and photos.",
          "Test it on your phone on mobile data, not office Wi-Fi.",
        ],
      },
      {
        kind: "p",
        text: "Do these in winter, while searches are quiet, and the site is indexed and ready when demand climbs in spring. Ranking takes weeks to build, not days.",
      },
      { kind: "h2", text: "Get a free homepage preview before you pay anything" },
      {
        kind: "p",
        text: "At CRAFTLOGIC we build custom websites for local service businesses, shaped around your budget. You see a Free Homepage Preview first, approve the design, and only then agree the exact all-inclusive plan.",
      },
      {
        kind: "p",
        text: "Claim yours at https://craftlogic.live or write to info@craftlogic.live. Show us your best finished yard, and we will show you the homepage it deserves.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get more landscaping clients online?",
      },
      {
        kind: "p",
        text: "Start with a complete Google Business Profile, recent reviews, and a website with one page per service showing finished work, towns served and price ranges. Homeowners compare two or three companies, so the site that answers cost, area and proof first usually gets the estimate request.",
      },
      {
        kind: "p",
        text: "Should a landscaping website show prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 honest ranges, not fixed quotes. Cost searches are buying searches, and a range with the factors that move it helps qualified homeowners ask while filtering out jobs that were never a fit.",
      },
      {
        kind: "p",
        text: "What photos should a landscaper put on their website?",
      },
      {
        kind: "p",
        text: "Your own finished yards, photographed in good light, grouped by service and town. Five to ten strong photos per service page beat a large mixed gallery, and recent project photos also strengthen your Google profile.",
      },
      {
        kind: "p",
        text: "When is the best time to launch a landscaping website?",
      },
      {
        kind: "p",
        text: "In winter, before spring demand rises. Searches climb about fivefold from December to April, and a site launched early has time to be indexed and collect reviews before the rush.",
      },
    ],
  },
  {
    slug: "how-pest-control-website-gets-calls",
    title: "How a Pest Control Website Gets Calls in 2026",
    description: "See how a pest control website with pest pages, plan prices, safety answers and tap-to-call turns urgent near-me searches into booked jobs in 2026.",
    date: "December 22, 2026",
    published: "2026-12-22",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Pest control near me\" is searched about 201,000 times a month in the US (Google Keyword Planner data pulled November\u2013December 2026). Almost none of those searchers are browsing for fun.",
      },
      {
        kind: "p",
        text: "They found mice in the kitchen, wasps by the door, or bed bugs in a bedroom. They want the problem gone, and they call the company that answers their questions first.",
      },
      {
        kind: "image",
        src: "/blog-images/how-pest-control-website-gets-calls.jpg",
        alt: "Pest control website booking on a smartphone beside professional treatment equipment outside a house in winter",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "Pest control is an urgent search. The website that answers fastest \u2014 pest, price, safety, area \u2014 gets the call.",
      },
      { kind: "h2", text: "Why winter is rodent season for your website" },
      {
        kind: "p",
        text: "When temperatures drop, mice and rats move indoors for warmth and food. Searches like \"how to get rid of mice\" peak in autumn and stay high through winter.",
      },
      {
        kind: "p",
        text: "That means December and January visitors are not comparing logos. They are comparing who can come soon, what it costs, and whether it is safe around children and pets.",
      },
      { kind: "h2", text: "What does a homeowner check before calling a pest control company?" },
      {
        kind: "p",
        text: "Before booking, a homeowner needs six answers: Are you licensed? Do you come to my street? Do you treat my pest? What does the plan cover? What if pests come back? How do I book without a long phone call?",
      },
      {
        kind: "p",
        text: "If your homepage answers those six in the first screen or two, you have done most of the selling. If it says only \"quality pest solutions,\" the visitor keeps scrolling \u2014 to your competitor.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 41% always do (BrightLocal Local Consumer Review Survey 2026). Your reviews get you considered; your website closes the booking.",
      },
      {
        kind: "callout",
        text: "Reviews get you on the shortlist. Clear pest pages, plan prices and safety answers get you the job.",
      },
      { kind: "h2", text: "Why does every pest need its own page?" },
      {
        kind: "p",
        text: "People search for their exact problem, not \"pest control\" in general. \"Bed bug exterminator,\" \"cockroach exterminator\" and \"exterminator near me\" each get tens of thousands of US searches a month.",
      },
      {
        kind: "p",
        text: "One page that says \"we handle all pests\" matches almost none of those searches well. A dedicated page for each pest you treat matches the search, the worry, and the booking in one place.",
      },
      {
        kind: "p",
        text: "Each pest page should say, in plain words:",
      },
      {
        kind: "list",
        items: [
          "The signs that confirm this pest, so the visitor knows they are in the right place",
          "What your visit involves and how many visits are usually needed",
          "How to prepare the home before treatment",
          "When it is safe for children and pets afterwards",
          "A clear next step: tap to call, or a short booking form",
        ],
      },
      { kind: "h2", text: "How much does pest control cost \u2014 and should your website say?" },
      {
        kind: "p",
        text: "Cost is one of the first questions every homeowner asks. A page that hides every number behind \"call for a quote\" forces a phone call many people will not make.",
      },
      {
        kind: "p",
        text: "You do not have to publish an exact price for every home. A clear starting price, or what sets the price \u2014 home size, pest type, visit frequency, first treatment \u2014 is enough to build trust and filter out callers who were never going to pay your rates.",
      },
      { kind: "h2", text: "One-time treatment vs. recurring plan: which should you sell online?" },
      {
        kind: "p",
        text: "One-off treatments pay today. Quarterly or monthly plans are the steady income of this trade \u2014 and the plan page is where that income is won or lost.",
      },
      {
        kind: "list",
        items: [
          "Pests covered \u2014 \"Call for a quote\" website: \"All pests\" \u2014 unclear. Clear plan website: Named pests, in writing.",
          "Visit frequency \u2014 \"Call for a quote\" website: Not stated. Clear plan website: Monthly / quarterly, stated.",
          "If pests return \u2014 \"Call for a quote\" website: No promise shown. Clear plan website: Re-service rule in plain words.",
          "Price \u2014 \"Call for a quote\" website: Hidden. Clear plan website: Starting price or price factors.",
          "Booking \u2014 \"Call for a quote\" website: Phone only, office hours. Clear plan website: Tap-to-call + short form, 24/7.",
          "Result \u2014 \"Call for a quote\" website: Visitor calls a competitor. Clear plan website: Visitor books with confidence.",
        ],
      },
      {
        kind: "callout",
        text: "Homeowners comparing plans are comparing certainty. The company that explains the plan in writing wins.",
      },
      { kind: "h2", text: "Is pest treatment safe for children and pets?" },
      {
        kind: "p",
        text: "This is the second question after speed, and most pest websites never answer it. Silence makes a worried parent assume the worst and call someone else.",
      },
      {
        kind: "p",
        text: "Answer it on every pest page, not only on a safety page nobody finds. Say what products you use, where you apply them, what the household should do, and how long to stay out of treated rooms.",
      },
      {
        kind: "p",
        text: "Clear, specific safety information is one of the strongest trust signals a pest control website can have. It also reduces the anxious phone calls that eat your office time.",
      },
      { kind: "h2", text: "How does Google Maps send pest control jobs to your website?" },
      {
        kind: "p",
        text: "For \"near me\" searches, Google shows a map pack of local businesses first. Your Google Business Profile \u2014 services, areas, photos, reviews \u2014 decides whether you appear there.",
      },
      {
        kind: "p",
        text: "But the profile alone does not finish the job. A homeowner who taps through and finds clear pest pages, a licence number, named service towns and recent reviews books instead of scrolling on.",
      },
      {
        kind: "p",
        text: "Keep both in sync: same services, same towns, same phone number on your profile and your website. We explain the profile side in how to get more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls), and the review side in how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers).",
      },
      { kind: "h2", text: "What should a pest control website include in 2026?" },
      {
        kind: "p",
        text: "Work through this checklist in order. Each item answers a real question a homeowner asks before booking.",
      },
      {
        kind: "list",
        items: [
          "First screen: what you treat, where you work, and a tap-to-call button \u2014 visible on a phone without scrolling.",
          "A page per pest: rodents, bed bugs, cockroaches, ants, wasps, termites \u2014 only the ones you actually treat.",
          "Plan page: pests covered, visit frequency, re-service promise, starting price.",
          "Safety answers: children, pets, preparation, and when rooms are safe again.",
          "Proof: licence number, insurance, real photos of your vans and equipment, recent reviews with town names.",
          "Service area by name: towns and neighbourhoods listed in words, not only a radius map.",
          "Fast mobile booking: tap-to-call on every page plus a short form for late-night finds.",
        ],
      },
      {
        kind: "p",
        text: "Speed matters too: an urgent visitor on a phone will not wait for a slow page. See why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds), and how the same pattern works for other trades in how a plumber website gets calls (https://craftlogic.live/blog/how-plumber-website-gets-calls).",
      },
      {
        kind: "callout",
        text: "Hand your phone to someone outside the company. If they cannot find pest, price, area and booking in two minutes, neither can a customer.",
      },
      { kind: "h2", text: "How CRAFTLOGIC builds pest control websites" },
      {
        kind: "p",
        text: "At CRAFTLOGIC we build fast, mobile-first websites for local service companies \u2014 pest pages that match real searches, plan pages that sell recurring work, and booking that works at midnight. See examples in our portfolio (https://craftlogic.live/work) and what is included in our services (https://craftlogic.live/#services).",
      },
      {
        kind: "p",
        text: "Tell us your budget and we will shape the right plan around it. You see a free homepage concept first, and the exact all-inclusive plan only after you approve the design \u2014 no hidden costs.",
      },
      { kind: "h2", text: "Ready to turn urgent searches into booked jobs?" },
      {
        kind: "p",
        text: "Claim your Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live before paying anything. Tell us your town and the pests you treat most, and we will show you what your homepage could look like.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Do pest control companies need a website if they are on Google Maps?",
      },
      {
        kind: "p",
        text: "Yes \u2014 the map listing gets you seen, but the website answers price, safety and plan questions that decide the booking. Homeowners who find clear answers book; those who find nothing keep scrolling.",
      },
      {
        kind: "p",
        text: "What pages should a pest control website have?",
      },
      {
        kind: "p",
        text: "A homepage, one page per pest you treat, a recurring plan page with prices, a service-area page naming your towns, and a contact page with tap-to-call. That structure matches how homeowners actually search.",
      },
      {
        kind: "p",
        text: "Should a pest control website show prices?",
      },
      {
        kind: "p",
        text: "At least a starting price or the factors that set the price. Hidden prices force phone calls many homeowners will not make, while clear pricing builds trust and filters out unsuitable enquiries.",
      },
      {
        kind: "p",
        text: "How do I get more pest control calls from Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile, collect recent reviews, and link it to a fast website with pest-specific pages and named service areas. Ranking is earned over time and never guaranteed, but this is the honest route that works.",
      },
    ],
  },
  {
    slug: "how-moving-company-website-gets-quotes",
    title: "How a Moving Company Website Gets Quote Requests in 2026",
    description: "See how a moving company website with clear prices, licence proof, real reviews and a fast quote form turns 'movers near me' searches into booked moves.",
    date: "December 24, 2026",
    published: "2026-12-24",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Movers near me\" is searched about 301,000 times a month in the US (Google Keyword Planner data, November 2025\u2013October 2026). Almost every one of those searchers has a date, a home full of belongings, and a shortlist of two or three companies.",
      },
      {
        kind: "p",
        text: "They are not looking for the cheapest truck. They are looking for a company they can trust with everything they own \u2014 and your website is where that trust is won or lost.",
      },
      {
        kind: "image",
        src: "/blog-images/how-moving-company-website-gets-quotes.jpg",
        alt: "Moving company website quote form on a smartphone beside a navy and teal moving truck and packed boxes",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A moving customer is handing strangers their whole home. Your website must prove you are real, licensed and clear on price before it asks for the quote.",
      },
      { kind: "h2", text: "Why January is the month to fix your website" },
      {
        kind: "p",
        text: "Moving searches rise and fall with the calendar. US searches for \"movers near me\" peaked at about 368,000 in January, February and October 2026, well above the quieter winter weeks.",
      },
      {
        kind: "p",
        text: "That means the pages, reviews and quote form you fix now are in place when the January rush arrives. Rankings and reviews take weeks to build, so December is preparation month, not waiting month.",
      },
      { kind: "h2", text: "What does a customer check before requesting a moving quote?" },
      {
        kind: "p",
        text: "Before asking for a price, a customer needs six answers: Are you a real, licensed company? Do you move from my town to my new town? What will it roughly cost? How do you protect my furniture? What happens if something breaks? How fast will you reply?",
      },
      {
        kind: "p",
        text: "If your homepage answers those six in the first screen or two, you have done most of the selling. If it says only \"trusted moving solutions,\" the visitor requests a quote from the next company instead.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 41% always do (BrightLocal Local Consumer Review Survey 2026). Your reviews get you considered; your website turns that consideration into a quote request.",
      },
      {
        kind: "callout",
        text: "Reviews get you on the shortlist. Licence proof, clear pricing and a fast quote form get you the move.",
      },
      { kind: "h2", text: "Why does every type of move need its own page?" },
      {
        kind: "p",
        text: "People search for their exact move, not \"moving company\" in general. \"Local movers,\" \"long distance movers,\" \"piano movers near me\" and \"office movers\" each get tens of thousands of US searches a month.",
      },
      {
        kind: "p",
        text: "One page that says \"we move everything\" matches almost none of those searches well. A dedicated page for each service you offer matches the search, the worry, and the quote in one place.",
      },
      {
        kind: "p",
        text: "Each service page should say, in plain words:",
      },
      {
        kind: "list",
        items: [
          "What is included: crew size, truck, blankets, packing, stairs and long carries",
          "How the price is worked out for this type of move",
          "What you need from the customer before moving day",
          "How furniture and fragile items are protected",
          "A clear next step: a short quote form, or tap to call",
        ],
      },
      { kind: "h2", text: "How much does a move cost \u2014 and should your website say?" },
      {
        kind: "p",
        text: "Cost is the first question every moving customer asks. A page that hides every number behind \"get a quote\" forces a form many people will not fill in for a company they do not trust yet.",
      },
      {
        kind: "p",
        text: "You do not have to publish an exact price for every home. A clear starting price, an hourly rate for local moves, or the factors that set the price \u2014 distance, home size, packing, access \u2014 is enough to build trust and filter out enquiries that were never going to book.",
      },
      { kind: "h2", text: "Broker vs. carrier: can customers tell what you are?" },
      {
        kind: "p",
        text: "Customers are warned to check whether a mover is a broker who sells the job on, or the carrier who actually arrives with the truck. If your website never says which you are, cautious customers assume the worst.",
      },
      {
        kind: "list",
        items: [
          "Who arrives \u2014 Vague website: Not stated. Clear, trusted website: Your own crew and marked truck, stated.",
          "Licence \u2014 Vague website: No number shown. Clear, trusted website: Licence / USDOT number in the footer.",
          "Price \u2014 Vague website: \"Get a quote\" only. Clear, trusted website: Starting price or price factors.",
          "Estimate \u2014 Vague website: Phone guess. Clear, trusted website: Written estimate after a survey.",
          "Damage cover \u2014 Vague website: Not mentioned. Clear, trusted website: Cover options in plain words.",
          "Booking \u2014 Vague website: Long form, slow reply. Clear, trusted website: Short form, fast written reply.",
        ],
      },
      {
        kind: "callout",
        text: "Moving fraud stories make customers careful. The company that shows its licence, address and pricing in writing wins the careful customer.",
      },
      { kind: "h2", text: "How does Google Maps send moving jobs to your website?" },
      {
        kind: "p",
        text: "For \"near me\" searches, Google shows a map pack of local businesses first. Your Google Business Profile \u2014 services, service areas, photos of your real trucks, reviews \u2014 decides whether you appear there.",
      },
      {
        kind: "p",
        text: "But the profile alone does not finish the job. A customer who taps through and finds service pages, a licence number, named towns and recent reviews requests a quote instead of scrolling on.",
      },
      {
        kind: "p",
        text: "Keep both in sync: same services, same areas, same phone number on your profile and your website. We explain the profile side in how to get more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls), and the review side in how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers).",
      },
      { kind: "h2", text: "What should a moving company website include in 2026?" },
      {
        kind: "p",
        text: "Work through this checklist in order. Each item answers a real question a customer asks before requesting a quote.",
      },
      {
        kind: "list",
        items: [
          "First screen: what you move, where you work, and a \"Get my quote\" button \u2014 visible on a phone without scrolling.",
          "A page per service: local, long distance, packing, office, piano \u2014 only the moves you actually do.",
          "Pricing guidance: starting price, hourly rate, or the factors that set the price.",
          "Trust proof: licence number, insurance, real photos of your trucks and crew, recent reviews with town names.",
          "Service area by name: towns and routes listed in words, not only a radius map.",
          "Short quote form: from, to, date, home size, phone \u2014 five fields, not twenty.",
          "Fast reply promise: say how quickly a written quote arrives, then keep that promise.",
        ],
      },
      {
        kind: "p",
        text: "Speed matters too: a customer comparing three movers on a phone will not wait for a slow page. See why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds), and how the same pattern works for other trades in how a cleaning company gets found online (https://craftlogic.live/blog/how-customers-find-cleaning-company-online).",
      },
      {
        kind: "callout",
        text: "Hand your phone to someone outside the company. If they cannot find price guidance, licence proof and the quote form in two minutes, neither can a customer.",
      },
      { kind: "h2", text: "How CRAFTLOGIC builds moving company websites" },
      {
        kind: "p",
        text: "At CRAFTLOGIC we build fast, mobile-first websites for local service companies \u2014 service pages that match real searches, pricing pages that build trust, and quote forms that work at midnight. See examples in our portfolio (https://craftlogic.live/work) and what is included in our services (https://craftlogic.live/#services).",
      },
      {
        kind: "p",
        text: "Tell us your budget and we will shape the right plan around it. You see a free homepage concept first, and the exact all-inclusive plan only after you approve the design \u2014 no hidden costs.",
      },
      { kind: "h2", text: "Ready to turn moving searches into booked moves?" },
      {
        kind: "p",
        text: "Claim your Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live before paying anything. Tell us your town and the moves you want more of, and we will show you what your homepage could look like.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Do moving companies need a website if they are on Google Maps?",
      },
      {
        kind: "p",
        text: "Yes \u2014 the map listing gets you seen, but the website answers licence, pricing and damage-cover questions that decide the quote request. Customers who find clear answers enquire; those who find nothing keep scrolling.",
      },
      {
        kind: "p",
        text: "What pages should a moving company website have?",
      },
      {
        kind: "p",
        text: "A homepage, one page per service you offer, a pricing guidance page, a service-area page naming your towns and routes, and a short quote form. That structure matches how customers actually search.",
      },
      {
        kind: "p",
        text: "Should a moving company website show prices?",
      },
      {
        kind: "p",
        text: "At least a starting price, an hourly rate, or the factors that set the price. Hidden prices force enquiries many customers will not make, while clear pricing builds trust and filters out unsuitable jobs.",
      },
      {
        kind: "p",
        text: "How do I get more moving quote requests from Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile, collect recent reviews, and link it to a fast website with service-specific pages and named areas. Ranking is earned over time and never guaranteed, but this is the honest route that works.",
      },
    ],
  },
  {
    slug: "how-locksmith-website-gets-calls",
    title: "How a Locksmith Website Gets More Calls in 2026",
    description: "A locksmith website with clear call-out prices, licence proof, real reviews and tap-to-call turns urgent 'locksmith near me' searches into booked jobs.",
    date: "December 25, 2026",
    published: "2026-12-25",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Locksmith near me\" is searched about 301,000 times a month in the US (Semrush US data, December 2026). Most of those searchers are standing outside a locked door, in a car park, or at a new home that needs its locks changed today.",
      },
      {
        kind: "p",
        text: "They will call one of the first businesses they trust. A locksmith website that proves you are real, local and clear on price wins that call \u2014 a vague one loses it in seconds.",
      },
      {
        kind: "image",
        src: "/blog-images/how-locksmith-website-gets-calls.jpg",
        alt: "Locksmith website design with brass lock, cut keys and a phone showing five stars and a call button",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A locked-out customer is not comparing design. They are checking: are you real, are you near, what will it cost, and can I call you in one tap?",
      },
      { kind: "h2", text: "Why trust is the whole job for a locksmith website" },
      {
        kind: "p",
        text: "Locksmithing has a trust problem other trades do not. Fake listings and bait prices are common enough that consumer agencies warn customers to ask for the full price upfront, including service and travel costs.",
      },
      {
        kind: "p",
        text: "That warning is your opportunity. When your website answers the scam checks before the customer even asks, you look like the safe choice next to every listing that hides its price and address.",
      },
      { kind: "h2", text: "What should a locksmith website show first?" },
      {
        kind: "p",
        text: "Put five things where a phone visitor sees them without scrolling: a tap-to-call number, your service area, your call-out price or price range, your licence or registration where your state issues one, and your Google rating with review count.",
      },
      {
        kind: "p",
        text: "A November 2026 check of 20 top-ranked US locksmith websites found only 3 showed any price and only 4 showed a licence number \u2014 none showed all five trust items together. That gap is the easiest win in this trade.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 47% will not use one with fewer than 20 reviews (BrightLocal Local Consumer Review Survey 2026). If your reviews are strong, show the number on the homepage instead of hoping visitors find it.",
      },
      {
        kind: "callout",
        text: "Your Google reviews already did the hard work. Put the stars and the count beside your call button, where the decision happens.",
      },
      { kind: "h2", text: "How much does a locksmith call-out cost?" },
      {
        kind: "p",
        text: "This is the question customers fear asking, because they have heard stories of a low phone quote becoming a large bill at the door. Answer it on the website, in plain numbers.",
      },
      {
        kind: "p",
        text: "Show your call-out or service fee, what a standard lockout opening usually costs, and what makes the price change \u2014 night hours, a high-security lock, or a car key that needs programming. A clear range beats \"call for pricing\" every time.",
      },
      { kind: "h2", text: "Price guidance that builds trust" },
      {
        kind: "list",
        items: [
          "Emergency lockout: service fee + typical total range, day and night.",
          "Lock change or rekey: price per lock, and whether new hardware is included.",
          "Car keys: range by key type, and what information you need from the customer.",
          "What is included: travel within your area, and any extra charge beyond it.",
        ],
      },
      {
        kind: "p",
        text: "You are not locking yourself into one price. You are proving the final bill will not be a surprise, which is exactly what a nervous customer needs to hear.",
      },
      { kind: "h2", text: "Which service pages does a locksmith website need?" },
      {
        kind: "p",
        text: "One page that lists everything ranks for almost nothing. Give each service people actually search for its own page: emergency lockout, lock change and rekeying, car key replacement, smart lock installation, and commercial locks for shops and offices.",
      },
      {
        kind: "p",
        text: "Each page should say what the job involves, roughly how long it takes, the price guidance, and the towns you cover. That is the same structure we use on our services (https://craftlogic.live/#services) work for local trades, and you can see finished examples in our portfolio (https://craftlogic.live/work).",
      },
      { kind: "h2", text: "Town pages, done honestly" },
      {
        kind: "p",
        text: "If you genuinely cover several towns, a page for each main town helps Google match you to \"locksmith near me\" searches there. Keep each page real \u2014 response times, areas and reviews from that town \u2014 never the same text with only the town name swapped.",
      },
      {
        kind: "callout",
        text: "One honest page per service and per main town beats thirty copied pages. Google and customers both spot copies.",
      },
      { kind: "h2", text: "How do reviews win the emergency call?" },
      {
        kind: "p",
        text: "74% of consumers only consider reviews from the last three months, and 68% will only use a business rated four stars or higher (BrightLocal 2026). For an emergency trade, fresh reviews are proof you still show up fast.",
      },
      {
        kind: "p",
        text: "Ask for the review the same day, while the relief is fresh: a short text with your Google review link after the job. Reply to every review, including the hard ones \u2014 calm replies are read by the next locked-out customer.",
      },
      {
        kind: "p",
        text: "Our guide on how online reviews bring more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows the asking routine in detail. The same habit also strengthens your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls), where most emergency searches start.",
      },
      { kind: "h2", text: "Generic listing vs. a locksmith website that gets calls" },
      {
        kind: "list",
        items: [
          "Price: a generic listing says \"call for pricing\"; a website built to win the call shows the call-out fee and typical ranges.",
          "Proof you are real: no address and no licence, versus service area, licence, and real van and workshop photos.",
          "Reviews: hidden on Google, versus stars and count beside the call button.",
          "Calling: number buried in text, versus a one-tap call button on every phone screen.",
          "Services: one long list, versus a page for each service and main town.",
          "Speed: slow, cluttered pages, versus fast pages that open on a weak signal.",
        ],
      },
      { kind: "h2", text: "Your 7-step locksmith website checklist" },
      {
        kind: "list",
        items: [
          "1. Tap-to-call button fixed on phone screens, with your real local number.",
          "2. Call-out price guidance on the homepage and every service page.",
          "3. Licence or registration shown where your state issues one.",
          "4. Google stars and review count beside the call button.",
          "5. One page per service \u2014 lockout, rekey, car keys, smart locks, commercial.",
          "6. Honest town pages for the areas you truly cover, with real detail.",
          "7. Same-day review texts after every job, and a reply to every review.",
        ],
      },
      {
        kind: "p",
        text: "Speed matters more for you than most trades: a locked-out visitor on a weak signal will not wait. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) covers the fixes.",
      },
      {
        kind: "callout",
        text: "Fix the five trust items first \u2014 call button, price, licence, reviews, service area. Everything else on the site supports those five.",
      },
      { kind: "h2", text: "See your new homepage before you pay anything" },
      {
        kind: "p",
        text: "If your current website hides your price, your reviews or your phone number, you are losing emergency calls you already earned. CRAFTLOGIC builds fast, trust-first websites for local service businesses, shaped around your budget. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. You see the design first, approve it, and only then decide \u2014 no payment before you have seen exactly what you are buying.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get more locksmith calls from Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile, keep fresh reviews coming, and make your website prove price, licence and service area in the first screen. Most emergency customers call one of the first three trusted results they see.",
      },
      {
        kind: "p",
        text: "Should a locksmith website show prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 show your call-out fee and typical ranges, plus what changes the price. Clear pricing answers the biggest fear in this trade and separates you from bait-price listings.",
      },
      {
        kind: "p",
        text: "What pages does a locksmith website need?",
      },
      {
        kind: "p",
        text: "A homepage with the five trust items, one page per service (lockout, rekey, car keys, smart locks, commercial), honest town pages, and a contact page with tap-to-call. Each page should carry price guidance and reviews.",
      },
      {
        kind: "p",
        text: "How many reviews does a locksmith need?",
      },
      {
        kind: "p",
        text: "At least 20 to clear the bar most consumers set, and fresh ones every month, because 74% only consider reviews from the last three months. Ask the same day, by text, after every job.",
      },
    ],
  },
  {
    slug: "how-physiotherapy-website-gets-bookings",
    title: "How a Physiotherapy Website Gets Bookings in 2026",
    description: "A physiotherapy website with clear first-visit prices, insurance answers and online booking turns 'physio near me' searches into booked patients.",
    date: "December 26, 2026",
    published: "2026-12-26",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Physical therapy near me\" is searched about 368,000 times a month in the US (Google Ads data pulled December 2026). Most of those searchers are in pain right now \u2014 a sore back, a knee that will not bend, a shoulder that stopped them sleeping.",
      },
      {
        kind: "p",
        text: "They are not browsing. They are choosing one clinic, usually tonight, from the few that answer their questions fastest. A physiotherapy website that shows price, insurance, availability and proof wins that booking.",
      },
      {
        kind: "image",
        src: "/blog-images/how-physiotherapy-website-gets-bookings.jpg",
        alt: "Physiotherapy website booking on a smartphone in a navy and teal treatment room with table, bands and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A patient in pain checks four things: can you treat my problem, what does the first visit cost, do you take my insurance, and can I book without calling?",
      },
      { kind: "h2", text: "Why direct booking changed everything for physio clinics" },
      {
        kind: "p",
        text: "Patients no longer need a doctor's note to start. The American Physical Therapy Association reports that all 50 states now allow some form of direct access to a physical therapist \u2014 yet only 41% of adults know it (APTA, 2025).",
      },
      {
        kind: "p",
        text: "That gap is your opportunity. The clinic whose website says \"book direct, no referral needed\" in plain words gets the patient who would otherwise wait weeks, or give up and search again.",
      },
      { kind: "h2", text: "What should a physiotherapy website show first?" },
      {
        kind: "p",
        text: "Put five things where a phone visitor sees them without scrolling: a Book Online button, your first-visit price or price guidance, the insurance plans you accept, your Google rating with review count, and your location with opening hours.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 47% will not use one with fewer than 20 reviews (BrightLocal Local Consumer Review Survey 2026). If your reviews are strong, show the stars beside the booking button \u2014 not buried at the bottom of the page.",
      },
      {
        kind: "p",
        text: "74% only consider reviews from the last three months (BrightLocal 2026). For a clinic, fresh reviews are proof that real patients are still getting better with you this month, not three years ago.",
      },
      {
        kind: "callout",
        text: "Your Google reviews already did the hard work. Put the stars and the count beside your booking button, where the decision happens.",
      },
      { kind: "h2", text: "How much does a first physiotherapy visit cost?" },
      {
        kind: "p",
        text: "This is the question patients fear asking, so most clinic websites hide it \u2014 and lose the booking to the clinic that answers it. Show your initial assessment price, your follow-up price, and how long each session lasts.",
      },
      {
        kind: "p",
        text: "Then answer the insurance question in the same place: which plans you bill directly, whether you are in-network or out-of-network, and what a self-pay patient should expect. Plain numbers build more trust than \"contact us for pricing\" ever will.",
      },
      { kind: "h2", text: "Price guidance that builds trust" },
      {
        kind: "list",
        items: [
          "Initial assessment: price, session length, and what it includes.",
          "Follow-up sessions: price per session, and any package pricing.",
          "Insurance: plans accepted, direct billing, and what the patient pays.",
          "No referral needed: say it clearly, with any state limits explained simply.",
        ],
      },
      {
        kind: "p",
        text: "You are not promising a cure or a fixed number of sessions. You are proving the first step is clear and affordable, which is exactly what a patient in pain needs to hear.",
      },
      { kind: "h2", text: "Which condition pages does a physio website need?" },
      {
        kind: "p",
        text: "Patients search for their problem, not your profession. \"Physical therapy for back pain\" alone gets about 40,500 US searches a month, and pelvic floor therapy searches run to 27,100 a month (Google Ads data, December 2026).",
      },
      {
        kind: "p",
        text: "Give each condition you treat most its own page: back pain, neck pain, knee rehab after surgery, sports injuries, pelvic health, and shoulder pain. Each page should explain what a first visit looks like, how treatment usually progresses, and how to book.",
      },
      {
        kind: "p",
        text: "That is the same structure we use in our services (https://craftlogic.live/#services) work for clinics, and you can see finished examples in our portfolio (https://craftlogic.live/work). One honest page per condition also helps Google match you to the exact search, instead of one general page ranking for nothing.",
      },
      {
        kind: "callout",
        text: "One honest page per condition you treat beats one long services list. Patients search for their pain, not your job title.",
      },
      { kind: "h2", text: "Therapist bios that patients actually trust" },
      {
        kind: "p",
        text: "Show each therapist's photo, qualifications, registration or licence, and the conditions they treat most. A patient choosing who will handle their injured knee wants to see a real, qualified person before they book.",
      },
      {
        kind: "p",
        text: "Keep the language simple and honest. Never promise outcomes you cannot guarantee \u2014 explain your approach, your experience, and what the first session will cover.",
      },
      { kind: "h2", text: "How does online booking fill your calendar?" },
      {
        kind: "p",
        text: "If a patient must phone during office hours to book, you lose the person searching at 9pm with a sore back. Online booking with live availability, instant confirmation and automatic reminders turns that evening search into a filled slot.",
      },
      {
        kind: "p",
        text: "Our guide on how a booking system saves hours every week (https://craftlogic.live/blog/how-a-booking-system-saves-hours-every-week) shows the setup in detail. The same system cuts no-shows, because reminders reach patients before they forget.",
      },
      {
        kind: "p",
        text: "Ask for the review at discharge, when the result is fresh: a short text or email with your Google review link. Reply to every review in general words, never confirming anyone was a patient \u2014 privacy comes first in healthcare.",
      },
      {
        kind: "p",
        text: "Our guide on how online reviews bring more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) covers the asking routine, and a complete Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) is where most \"physio near me\" searches start.",
      },
      { kind: "h2", text: "Generic clinic site vs. a website that gets bookings" },
      {
        kind: "list",
        items: [
          "First-visit price: a generic site says \"contact us for pricing\"; a website built to win the booking shows assessment and follow-up prices.",
          "Referral: not mentioned, versus \"book direct, no referral needed\" up front.",
          "Insurance: vague or missing, versus plans listed with direct billing explained.",
          "Conditions: one long services list, versus a page for each condition treated.",
          "Booking: phone number only, versus online booking with live availability.",
          "Reviews: hidden on Google, versus stars and count beside the booking button.",
        ],
      },
      { kind: "h2", text: "Your 7-step physiotherapy website checklist" },
      {
        kind: "list",
        items: [
          "1. Book Online button fixed on phone screens, with live availability.",
          "2. First-visit price guidance on the homepage and every condition page.",
          "3. Insurance plans listed, with direct billing explained in plain words.",
          "4. \"No referral needed\" stated clearly, with any limits explained simply.",
          "5. One page per condition \u2014 back, knee, shoulder, sports, pelvic health.",
          "6. Therapist bios with photo, qualifications and registration shown.",
          "7. Review request at discharge, and a general reply to every review.",
        ],
      },
      {
        kind: "p",
        text: "Speed matters too: a patient on a phone with a painful back will not wait for slow pages. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) covers the fixes.",
      },
      {
        kind: "callout",
        text: "Fix the five booking items first \u2014 booking button, price, insurance, referral answer, reviews. Everything else on the site supports those five.",
      },
      { kind: "h2", text: "See your new homepage before you pay anything" },
      {
        kind: "p",
        text: "If your current website hides your prices, your insurance list or your booking button, you are losing patients who already found you. CRAFTLOGIC builds fast, trust-first websites for clinics and local service businesses, shaped around your budget. Tell us your budget and we will shape the right plan around it.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. You see the design first, approve it, and only then decide \u2014 no payment before you have seen exactly what you are buying.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do I get more physiotherapy patients from Google?",
      },
      {
        kind: "p",
        text: "Complete your Google Business Profile, keep fresh reviews coming, and make your website answer price, insurance and referral questions in the first screen. Most patients book one of the first few trusted clinics they see.",
      },
      {
        kind: "p",
        text: "Do patients need a referral for physiotherapy?",
      },
      {
        kind: "p",
        text: "In the US, all 50 states allow some form of direct access, though some states limit visits or time before a referral is needed. Say clearly on your website whether patients can book direct with you.",
      },
      {
        kind: "p",
        text: "Should a physiotherapy website show prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 show your initial assessment and follow-up prices, session lengths, and which insurance plans you accept. Clear pricing answers the biggest fear patients have and separates you from clinics that hide it.",
      },
      {
        kind: "p",
        text: "What pages does a physiotherapy website need?",
      },
      {
        kind: "p",
        text: "A homepage with booking, price and reviews, one page per condition you treat, therapist bios with qualifications, an insurance and pricing page, and a contact page with online booking. Each page should carry a clear booking button.",
      },
    ],
  },
  {
    slug: "how-daycare-website-gets-enrollments",
    title: "How a Daycare Website Gets Enrollments in 2026",
    description: "Parents search 'daycare near me' 450,000 times a month. Ages, hours, tuition guidance and tour booking on your daycare website turn searches into tours.",
    date: "December 27, 2026",
    published: "2026-12-27",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Daycare near me\" is searched about 450,000 times a month in the US, and it peaks near 550,000 in January (Google Keyword Planner data, read October 2026). \"Preschool near me\" peaks in January too, at about 201,000 searches.",
      },
      {
        kind: "p",
        text: "That means the next few weeks are enrollment season. Parents are choosing now, late at night, on their phones. A daycare website that answers their questions first gets the tour booking.",
      },
      {
        kind: "image",
        src: "/blog-images/how-daycare-website-gets-enrollments.jpg",
        alt: "Daycare website design with a bright navy and teal classroom, small tables, toy blocks and a phone showing tour booking and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A parent checks five things: ages you accept, hours, tuition guidance, safety and licence proof, and how to book a tour.",
      },
      { kind: "h2", text: "Why January decides your whole year" },
      {
        kind: "p",
        text: "Parents plan around work changes, new babies and fall enrollment. January and August are the two big search windows, so a website that is ready before January catches families while they are still comparing.",
      },
      {
        kind: "p",
        text: "Infant care is steadier, because parental leave ends in every month. \"Infant daycare near me\" runs at about 18,100 searches a month, so your infant room page should work all year, not only in enrollment season.",
      },
      { kind: "h2", text: "What should a daycare website show first?" },
      {
        kind: "p",
        text: "Put five things where a phone visitor sees them without scrolling: a Book a Tour button, the ages you accept, your opening hours, your Google rating with review count, and your location.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 47% will not use one with fewer than 20 reviews (BrightLocal Local Consumer Review Survey 2026). For childcare, reviews are not decoration \u2014 they are the trust check before a parent trusts you with their child.",
      },
      {
        kind: "p",
        text: "74% only consider reviews from the last three months (BrightLocal 2026). Fresh parent reviews prove your classrooms are loved now, not three years ago.",
      },
      {
        kind: "callout",
        text: "Put your stars and review count beside the Book a Tour button, where the parent's decision actually happens.",
      },
      { kind: "h2", text: "How much does daycare cost per month?" },
      {
        kind: "p",
        text: "\"Daycare cost\" and \"affordable daycare near me\" are searched thousands of times a month, yet most daycare websites hide tuition completely. Parents then assume the worst, or choose the center that gave a clear range.",
      },
      {
        kind: "p",
        text: "You do not need one exact price for every family. Show tuition guidance by age group, what is included (meals, diapers, extended hours), and any registration or waitlist fee. Honest ranges build more trust than \"call for pricing\" ever will.",
      },
      { kind: "h2", text: "Tuition guidance that builds trust" },
      {
        kind: "list",
        items: [
          "By age group: infant, toddler, preschool and after-school ranges.",
          "What is included: meals, snacks, supplies and extended hours.",
          "Extra fees: registration, waitlist and late pickup, stated plainly.",
          "Help available: subsidies or employer benefits you accept, if any.",
        ],
      },
      {
        kind: "p",
        text: "A parent who understands the price books a tour. A parent who cannot find it keeps searching.",
      },
      { kind: "h2", text: "Which age-group pages does a daycare website need?" },
      {
        kind: "p",
        text: "Parents do not search for \"childcare\" in general. They search for their child's exact age, so give each room its own page, written the way parents search.",
      },
      {
        kind: "list",
        items: [
          "Infant daycare: from what age, ratios, feeding and sleep routines.",
          "Toddler program: daily routine, meals, outdoor play and potty training support.",
          "Preschool / pre-K: learning goals, school readiness and class size.",
          "After-school care: pickup schools, homework help and closing time.",
        ],
      },
      {
        kind: "p",
        text: "Each page should end with the same clear step: book a tour, or join the waitlist for that age group. One page per age also helps Google match you to the exact search.",
      },
      {
        kind: "callout",
        text: "One page per age group \u2014 infant, toddler, preschool, after-school \u2014 each with its own tour or waitlist button.",
      },
      { kind: "h2", text: "How do parents know your daycare is safe?" },
      {
        kind: "p",
        text: "Safety is the real question behind every search. Show your licence number, staff background checks, teacher-to-child ratios, secure entry, and how you update parents during the day.",
      },
      {
        kind: "p",
        text: "Real photos of your real classrooms matter more than stock photos. A clean, bright room, a safe outdoor area and a tidy kitchen tell a parent more than any slogan.",
      },
      { kind: "h2", text: "Proof parents look for" },
      {
        kind: "list",
        items: [
          "Licence and ratios for each age group, in plain words.",
          "Teacher profiles with qualifications and years at your center.",
          "Daily updates \u2014 photos, meals and nap reports through your parent app.",
          "Recent parent reviews, answered by you, not ignored.",
        ],
      },
      {
        kind: "p",
        text: "Our guide on how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows how to ask for reviews without sounding pushy. For a daycare, asking at pickup after a happy first month works best.",
      },
      { kind: "h2", text: "Daycare website vs. Google profile only: which fills seats?" },
      {
        kind: "list",
        items: [
          "Ages and rooms: Google profile only \u2014 one short description; a daycare website \u2014 has a page for each age group.",
          "Tuition guidance: Google profile only \u2014 not shown; a daycare website \u2014 clear ranges by age.",
          "Tour booking: Google profile only \u2014 phone call only; a daycare website \u2014 book a tour online, any time.",
          "Safety proof: Google profile only \u2014 a few photos; a daycare website \u2014 licence, ratios, teachers, routines.",
          "Waitlist: Google profile only \u2014 no system; a daycare website \u2014 join by age group, get called first.",
          "January searches: Google profile only \u2014 one listing among many; a daycare website \u2014 pages Google can rank per age.",
        ],
      },
      {
        kind: "p",
        text: "Your Google profile still matters \u2014 it wins the map result. Our post on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers that side. But the profile sends parents to your website to decide, and that is where tours are won or lost.",
      },
      { kind: "h2", text: "How fast should a daycare website load on a phone?" },
      {
        kind: "p",
        text: "Most parents search on a phone, often with a baby in one arm. If your site takes more than a few seconds, or the tour button is hard to tap, they move to the next center.",
      },
      {
        kind: "p",
        text: "Keep pages light, photos compressed and buttons big. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) explains the revenue side of speed in plain words.",
      },
      {
        kind: "callout",
        text: "Test your own site on your phone tonight. If you cannot book a tour in under a minute, parents cannot either.",
      },
      { kind: "h2", text: "7-step checklist before January enrollment season" },
      {
        kind: "list",
        items: [
          "1. Book a Tour button visible on the first phone screen, on every page.",
          "2. Ages and hours stated clearly, including earliest drop-off and latest pickup.",
          "3. Tuition guidance by age group, with what is included.",
          "4. One page per age group \u2014 infant, toddler, preschool, after-school.",
          "5. Licence, ratios and teacher profiles shown as safety proof.",
          "6. Fresh parent reviews \u2014 aim for 20 or more, with recent ones on top.",
          "7. Waitlist form by age group, so full rooms still collect future families.",
        ],
      },
      {
        kind: "p",
        text: "You can see how we build sites like this in our portfolio (https://craftlogic.live/work), and what a complete build includes on our services page (https://craftlogic.live/#services). A custom booking and waitlist flow is exactly the kind of system we engineer for local businesses.",
      },
      { kind: "h2", text: "Claim your Free Homepage Preview" },
      {
        kind: "p",
        text: "January searches are coming whether your website is ready or not. See what your daycare homepage could look like before you pay anything.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. Tell us your budget and we will shape the right plan around it. The design is approved by you before the full build begins.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do parents find a daycare near them?",
      },
      {
        kind: "p",
        text: "Most start with a Google search like \"daycare near me,\" then check reviews, ages, hours and tuition on the website. Centers that answer those questions clearly and offer online tour booking get contacted first.",
      },
      {
        kind: "p",
        text: "Should a daycare website show tuition prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 at least a clear range by age group, with what is included. Parents who cannot find any price guidance usually move on to a center that shows it.",
      },
      {
        kind: "p",
        text: "What is the best time to update a daycare website?",
      },
      {
        kind: "p",
        text: "Before January and August, the two peak search windows for daycare and preschool. Updating ages, tuition, photos and tour booking in December puts you in front of January families.",
      },
      {
        kind: "p",
        text: "Do daycares need online tour booking?",
      },
      {
        kind: "p",
        text: "It helps a lot, because parents search late at night when your office is closed. A simple tour form or calendar captures that family instead of losing them to the next center.",
      },
    ],
  },
  {
    slug: "how-optometrist-website-gets-eye-exams",
    title: "How an Optometrist Website Gets Eye Exams in 2026",
    description: "Eye exam near me peaks at 450,000 US searches in January. Insurance, exam pricing and online booking on your optometrist website turn searches into exams.",
    date: "December 28, 2026",
    published: "2026-12-28",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"Eye doctor near me\" is searched about 450,000 times a month in the US, \"optometrist near me\" about 301,000 times, and \"eye exam near me\" about 201,000 times (Google Ads Keyword Planner data, pulled December 2026).",
      },
      {
        kind: "p",
        text: "\"Eye exam near me\" also peaks in January, at about 450,000 searches, when new vision benefits start and people finally book the exam they postponed. An optometrist website that answers insurance, price and booking questions first gets that exam.",
      },
      {
        kind: "image",
        src: "/blog-images/how-optometrist-website-gets-eye-exams.jpg",
        alt: "Optometrist website design with a bright navy and teal eye exam room, phoropter, eyeglass frames and a phone showing exam booking and five stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A patient checks five things: insurance you accept, exam price without insurance, online booking, reviews, and how soon they can be seen.",
      },
      { kind: "h2", text: "Why January decides your exam book" },
      {
        kind: "p",
        text: "January is benefit-renewal season. Patients who waited in December search again with fresh coverage, and parents book children's exams before school routines fill up.",
      },
      {
        kind: "p",
        text: "The same searches stay strong all year, because prescriptions expire and glasses break in every month. A website ready before January catches the peak, then keeps working through back-to-school and year-end benefit deadlines.",
      },
      { kind: "h2", text: "What should an optometrist website show first?" },
      {
        kind: "p",
        text: "Put five things where a phone visitor sees them without scrolling: a Book an Eye Exam button, insurance plans you accept, your location, opening hours, and your Google rating with review count.",
      },
      {
        kind: "p",
        text: "97% of consumers read reviews for local businesses, and 47% will not use one with fewer than 20 reviews (BrightLocal Local Consumer Review Survey 2026). For eye care, reviews answer the real fear: will this doctor be careful, honest and on time?",
      },
      {
        kind: "p",
        text: "74% only consider reviews from the last three months (BrightLocal 2026). Fresh reviews prove your practice is trusted now, not three years ago.",
      },
      {
        kind: "callout",
        text: "Put your stars and review count beside the Book an Eye Exam button, where the patient's decision actually happens.",
      },
      { kind: "h2", text: "How much does an eye exam cost without insurance?" },
      {
        kind: "p",
        text: "\"Eye exam cost without insurance\" is searched about 6,600 times a month in the US (Google Ads data, December 2026), and \"cheap eye exam near me\" about 14,800 times. Most practice websites hide the price completely, so patients assume the worst and choose a chain that shows a number.",
      },
      {
        kind: "p",
        text: "Show a clear self-pay exam price, what it includes, and what costs extra, like contact lens fitting or retinal imaging. Honest pricing builds more trust than \"call for pricing\" ever will.",
      },
      { kind: "h2", text: "Exam pricing that builds trust" },
      {
        kind: "list",
        items: [
          "Comprehensive exam: your self-pay price, stated plainly.",
          "Contact lens exam: the extra fee, and what fitting includes.",
          "Children's exam: price and youngest age you see.",
          "Extras: retinal imaging or dilation, priced before the visit.",
        ],
      },
      {
        kind: "p",
        text: "A patient who understands the price books. A patient who cannot find it keeps searching.",
      },
      { kind: "h2", text: "Which insurance plans does your practice accept?" },
      {
        kind: "p",
        text: "Insurance is the first filter for most patients. \"Eye doctor that takes medicaid near me\" alone runs at about 12,100 searches a month in the US (Google Ads data, December 2026), yet many independent practices never name the plans they accept.",
      },
      {
        kind: "p",
        text: "List every vision and medical plan you take, in plain names patients recognise from their insurance card. Add one line on how to check coverage before booking, so nobody arrives unsure.",
      },
      {
        kind: "callout",
        text: "Name your accepted insurance plans on the homepage and booking page \u2014 not buried in a PDF nobody opens.",
      },
      { kind: "h2", text: "Which service pages does an optometrist website need?" },
      {
        kind: "p",
        text: "Patients do not search for \"eye care\" in general. They search for their exact need, so give each service its own page, written the way patients search.",
      },
      {
        kind: "list",
        items: [
          "Comprehensive eye exam: what is checked, how long it takes, price.",
          "Contact lens exam and fitting: brands, trial lenses, follow-up care.",
          "Children's eye exams: ages seen, what parents should expect.",
          "Dry eye, diabetic and urgent eye care: symptoms, when to book, same-day options.",
        ],
      },
      {
        kind: "p",
        text: "Each page should end with the same clear step: book this exam online, or call if it is urgent. One page per service also helps Google match you to the exact search, instead of one generic page matching nothing well.",
      },
      {
        kind: "p",
        text: "Our guide on how patients find a dentist online (https://craftlogic.live/blog/how-patients-find-a-dentist-online) shows the same pattern in another clinic business. Patients compare, then book with whoever answered clearly.",
      },
      { kind: "h2", text: "Optometrist website vs. Google profile only: which fills the book?" },
      {
        kind: "list",
        items: [
          "Insurance accepted: Google profile only \u2014 not shown clearly; an optometrist website \u2014 every plan named.",
          "Exam price: Google profile only \u2014 not shown; an optometrist website \u2014 self-pay price stated.",
          "Booking: Google profile only \u2014 phone call only; an optometrist website \u2014 book online, any time.",
          "Services: Google profile only \u2014 one short description; an optometrist website \u2014 a page per exam type.",
          "Children's exams: Google profile only \u2014 hard to confirm; an optometrist website \u2014 ages and price shown.",
          "January searches: Google profile only \u2014 one listing among many; an optometrist website \u2014 pages Google can rank per service.",
        ],
      },
      {
        kind: "p",
        text: "Your Google profile still matters \u2014 it wins the map result. Our post on getting more calls from your Google Business Profile (https://craftlogic.live/blog/google-business-profile-more-calls) covers that side. But the profile sends patients to your website to decide, and that is where exams are won or lost.",
      },
      { kind: "h2", text: "How fast should an optometry website load on a phone?" },
      {
        kind: "p",
        text: "Most patients search on a phone, often because their glasses just broke or their vision changed. If your site takes more than a few seconds, or the booking button is hard to tap, they move to the next practice.",
      },
      {
        kind: "p",
        text: "Keep pages light, photos compressed and buttons big. Our guide on why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) explains the revenue side of speed in plain words.",
      },
      {
        kind: "callout",
        text: "Test your own site on your phone tonight. If you cannot book an exam in under a minute, patients cannot either.",
      },
      { kind: "h2", text: "7-step checklist before January exam season" },
      {
        kind: "list",
        items: [
          "1. Book an Eye Exam button visible on the first phone screen, on every page.",
          "2. Insurance plans named on the homepage and booking page.",
          "3. Self-pay exam price stated, with contact lens and children's pricing.",
          "4. One page per service \u2014 comprehensive, contact lens, children's, dry eye and urgent care.",
          "5. Fresh patient reviews \u2014 aim for 20 or more, with recent ones on top.",
          "6. Hours and location matching your Google profile exactly.",
          "7. Online booking with reminders, so January no-shows do not empty the book.",
        ],
      },
      {
        kind: "p",
        text: "You can see how we build sites like this in our portfolio (https://craftlogic.live/work), and what a complete build includes on our services page (https://craftlogic.live/#services). A custom booking flow with insurance and pricing pages is exactly the kind of system we engineer for local clinics.",
      },
      { kind: "h2", text: "Claim your Free Homepage Preview" },
      {
        kind: "p",
        text: "January searches are coming whether your website is ready or not. See what your optometrist homepage could look like before you pay anything.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. Tell us your budget and we will shape the right plan around it. The design is approved by you before the full build begins.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "How do patients find an optometrist near them?",
      },
      {
        kind: "p",
        text: "Most start with a Google search like \"eye doctor near me\" or \"optometrist near me,\" then check insurance, reviews and booking on the website. Practices that answer those questions clearly get booked first.",
      },
      {
        kind: "p",
        text: "Should an optometrist website show exam prices?",
      },
      {
        kind: "p",
        text: "Yes \u2014 at least a clear self-pay price for a comprehensive exam, plus contact lens and children's pricing. Patients who cannot find any price usually choose a practice or chain that shows one.",
      },
      {
        kind: "p",
        text: "What is the best time to update an optometry website?",
      },
      {
        kind: "p",
        text: "Before January, when \"eye exam near me\" searches peak as vision benefits renew, and again before back-to-school season. Updating insurance, pricing, photos and booking in December puts you in front of January patients.",
      },
      {
        kind: "p",
        text: "Do optometrists need online booking?",
      },
      {
        kind: "p",
        text: "It helps a lot, because patients search at night and on weekends when your front desk is closed. A simple booking calendar with reminders captures that exam instead of losing it to the next practice.",
      },
    ],
  },
  {
    slug: "how-coffee-shop-website-gets-orders",
    title: "How a Coffee Shop Website Gets Orders in 2026",
    description: "See how a coffee shop website turns 'near me' searches into pickup orders with a clear menu, fast mobile pages, QR ordering and local SEO in 2026.",
    date: "December 30, 2026",
    published: "2026-12-30",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"coffee shop near me\" is searched about 9.14 million times a month in the US alone (Google Ads Keyword Planner data, pulled December 2026). Only restaurants get searched more.",
      },
      {
        kind: "p",
        text: "That searcher is usually standing on a street with a phone, deciding in under a minute. Your coffee shop website either answers them fast \u2014 open now, menu, prices, order ahead \u2014 or the cafe two streets away gets the order.",
      },
      {
        kind: "image",
        src: "/blog-images/how-coffee-shop-website-gets-orders.jpg",
        alt: "Coffee shop website design with a navy and teal cafe interior, espresso machine, pastry counter, phone pickup order screen and QR code stand",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "The customer is not comparing your beans. They are comparing how fast you answer.",
      },
      { kind: "h2", text: "Why do customers pick one coffee shop over another?" },
      {
        kind: "p",
        text: "Most people find a coffee shop on Google Maps first. Then they tap through to check three things: are you open, what do you serve, and can they order without queueing?",
      },
      {
        kind: "p",
        text: "If your website is slow, out of date, or just an Instagram link, they go back to the map. The next result is one tap away.",
      },
      {
        kind: "p",
        text: "That is why a coffee shop website is not a brochure. It is your order counter for people who have not walked in yet.",
      },
      { kind: "h2", text: "What should a coffee shop website show first?" },
      {
        kind: "p",
        text: "Put the answers on the first phone screen, without scrolling:",
      },
      {
        kind: "list",
        items: [
          "Open now or closed, with today's hours and holiday changes",
          "Address and a map link, plus where to park",
          "Menu with prices, written as text \u2014 not a photo of a chalkboard",
          "One clear \"Order ahead\" button, visible at the top",
          "Real photos of your drinks, pastries and space",
        ],
      },
      {
        kind: "callout",
        text: "Menu as text, not a PDF. Google can read text, phones open it fast, and customers can search it.",
      },
      {
        kind: "p",
        text: "A photo menu looks nice on Instagram. On a phone in bright sunlight, it is unreadable \u2014 and Google cannot rank what it cannot read. Our guide on what to put on a restaurant website (https://craftlogic.live/blog/what-to-put-on-a-restaurant-website) covers the same menu rules for food businesses.",
      },
      { kind: "h2", text: "How does online ordering help a coffee shop?" },
      {
        kind: "p",
        text: "The morning rush is where coffee shops lose money quietly. A long queue makes busy people walk past, even when they love your coffee.",
      },
      {
        kind: "p",
        text: "Order-ahead fixes that. A customer orders on the train, pays on their phone, and picks up at the counter. Your team makes drinks in order instead of taking orders one by one.",
      },
      { kind: "h2", text: "QR ordering at the table" },
      {
        kind: "p",
        text: "For customers already seated, a QR code on the table opens your menu on their phone. They order and pay without waiting for a server, and the order goes straight to your counter screen.",
      },
      {
        kind: "p",
        text: "That means fewer wrong orders, shorter waits, and tables that order a second round because it takes ten seconds. We explain the full setup in our QR ordering guide for restaurants (https://craftlogic.live/blog/qr-ordering-website-for-restaurants) \u2014 cafes use the same flow.",
      },
      {
        kind: "callout",
        text: "Every minute a customer waits to order is a minute they can change their mind.",
      },
      { kind: "h2", text: "How do you show up for \"coffee shop near me\"?" },
      {
        kind: "p",
        text: "Local search runs on three things: relevance, distance and popularity. You cannot move your shop, but you control the other two.",
      },
      {
        kind: "list",
        items: [
          "Google Business Profile: correct category (Coffee Shop or Cafe), exact hours, real photos, menu link, ordering link",
          "Reviews: ask happy regulars, reply to every review, keep them coming every week",
          "Your website: your town and neighbourhood named naturally, fast mobile pages, menu in text",
        ],
      },
      {
        kind: "p",
        text: "Reviews decide a lot of these taps. Our post on how online reviews bring more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows how to ask without sounding pushy.",
      },
      {
        kind: "p",
        text: "And if your site takes more than a few seconds to load on a phone, most searchers never see it at all. Speed is covered in why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds).",
      },
      { kind: "h2", text: "Instagram page vs. coffee shop website: which brings orders?" },
      {
        kind: "p",
        text: "Instagram is great for showing today's pastry. It is weak at answering \"are you open, where are you, can I order?\"",
      },
      {
        kind: "list",
        items: [
          "Found on Google Maps: Instagram only \u2014 only via profile link; website + ordering \u2014 directly, with menu and hours",
          "Menu with prices: Instagram only \u2014 buried in old posts; website + ordering \u2014 one tap, always current",
          "Order ahead / QR: Instagram only \u2014 DMs and waiting; website + ordering \u2014 paid order in under a minute",
          "Reviews: Instagram only \u2014 likes, not searchable; website + ordering \u2014 Google stars next to your name",
          "You own it: Instagram only \u2014 no, account can be restricted; website + ordering \u2014 yes, your domain, your data",
        ],
      },
      {
        kind: "p",
        text: "Keep posting on Instagram. Just send that attention somewhere that can take an order.",
      },
      { kind: "h2", text: "What does a coffee shop website cost in 2026?" },
      {
        kind: "p",
        text: "A simple site with menu, hours and an ordering link costs far less than a full custom ordering system. The right choice depends on your queue, not on fashion.",
      },
      {
        kind: "p",
        text: "What matters is payback: if order-ahead saves even a few lost morning customers a day, the site pays for itself fast. See how much a business website costs in 2026 (https://craftlogic.live/blog/how-much-does-a-business-website-cost-in-2026) for honest ranges, and our portfolio (https://craftlogic.live/work) and services (https://craftlogic.live/#services) for what we build.",
      },
      {
        kind: "callout",
        text: "Do not buy features. Buy back the customers your queue is losing.",
      },
      { kind: "h2", text: "Coffee shop website checklist: 7 steps" },
      {
        kind: "list",
        items: [
          "1. Claim and complete your Google Business Profile \u2014 category, hours, photos, menu and ordering links.",
          "2. Put today's hours, address and an \"Order ahead\" button on the first phone screen.",
          "3. Publish the full menu as text with prices, including milk options and allergen notes.",
          "4. Add order-ahead pickup, then QR table ordering if you have seating.",
          "5. Ask regulars for Google reviews every week, and reply to each one.",
          "6. Compress photos and test load speed on a mid-range phone, not office Wi-Fi.",
          "7. Update hours before every holiday \u2014 wrong hours lose more customers than no website.",
        ],
      },
      { kind: "h2", text: "Your next step" },
      {
        kind: "p",
        text: "Want to see what your coffee shop could look like online before you pay anything? Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. Tell us your budget and we will shape the right plan around it. You approve the design before you commit.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Does a small coffee shop really need a website?",
      },
      {
        kind: "p",
        text: "Yes, if you want the \"near me\" searchers. Google Maps finds you, but your website answers open/menu/order questions and takes the payment. Instagram alone cannot do that job.",
      },
      {
        kind: "p",
        text: "Can customers order and pay from their phone?",
      },
      {
        kind: "p",
        text: "Yes. Order-ahead pickup and QR table ordering let customers order and pay in under a minute. Your team sees the order on a counter screen, in sequence.",
      },
      {
        kind: "p",
        text: "How do I get more Google reviews for my cafe?",
      },
      {
        kind: "p",
        text: "Ask at the happy moment \u2014 when you hand over a great drink \u2014 and put a small review QR at the counter. Reply to every review, good or bad, within a day or two.",
      },
      {
        kind: "p",
        text: "Will a website help on slow afternoons too?",
      },
      {
        kind: "p",
        text: "It can. A clear menu, wifi and workspace details, and afternoon offers on your site and Google profile give laptop workers and students a reason to pick you.",
      },
    ],
  },
  {
    slug: "how-massage-website-gets-bookings",
    title: "How a Massage Website Gets More Bookings in 2026",
    description: "See how a massage website turns 'near me' searches into booked appointments with clear prices, online booking, reviews and local SEO that works in 2026.",
    date: "December 30, 2026",
    published: "2026-12-30",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"massage near me\" is searched about 6.12 million times a month in the US alone (Google Ads Keyword Planner data, pulled December 2026). That makes massage one of the most-searched local services in the country.",
      },
      {
        kind: "p",
        text: "Most of those searchers are not browsing. Their back hurts, their week was long, and they want an appointment today or tomorrow. Your massage website either lets them book in a minute, or the studio down the road gets that booking.",
      },
      {
        kind: "image",
        src: "/blog-images/how-massage-website-gets-bookings.jpg",
        alt: "Massage website design with a navy and teal massage studio, treatment table with folded towels, phone booking calendar and five gold stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A client in pain does not read your whole story. They check price, time, and trust \u2014 then they book.",
      },
      { kind: "h2", text: "Why do clients pick one massage studio over another?" },
      {
        kind: "p",
        text: "The search usually starts on Google Maps. Three studios show up with stars, distance, and a photo. The client taps the one that looks clean, close, and well reviewed.",
      },
      {
        kind: "p",
        text: "Then comes the real decision on your website. Can they see what you offer, what it costs, and book without calling during their workday? If any answer is missing, they go back to the map.",
      },
      {
        kind: "p",
        text: "That is why a massage website is not a brochure. It is your front desk that stays open after you close.",
      },
      { kind: "h2", text: "What should a massage website show first?" },
      {
        kind: "p",
        text: "Put the booking answers on the first phone screen, without scrolling:",
      },
      {
        kind: "list",
        items: [
          "Book now button, visible at the top, not buried in a menu",
          "Services in plain words \u2014 deep tissue, Swedish, sports, prenatal",
          "Prices by length \u2014 30, 60, and 90 minutes, no surprises",
          "Address, parking, and today's hours, with a map link",
          "Real photos of your rooms, tables, and reception",
        ],
      },
      {
        kind: "callout",
        text: "If a client has to call to learn the price, most will not call. They will book where the price is shown.",
      },
      {
        kind: "p",
        text: "Clear prices also protect your time. Clients who book already know the cost, so there are fewer awkward talks at the counter and fewer no-shows.",
      },
      { kind: "h2", text: "How does online booking help a massage business?" },
      {
        kind: "p",
        text: "Phone booking breaks exactly when you are busiest. You are with a client, the phone rings, and the caller hangs up and tries the next studio.",
      },
      {
        kind: "p",
        text: "Online booking fixes that gap. A client picks a service, a therapist, and a time at 10pm from their sofa. They get a confirmation, you get a filled slot, and nobody played phone tag.",
      },
      { kind: "h2", text: "Reminders that cut no-shows" },
      {
        kind: "p",
        text: "Automatic text or email reminders the day before do quiet, valuable work. The client confirms or reschedules early, and you can offer the empty slot to someone on your waitlist.",
      },
      {
        kind: "p",
        text: "A good booking system also takes a card or deposit for first visits. That one step makes people show up. We explain the wider time savings in our guide on how a booking system saves hours every week (https://craftlogic.live/blog/how-a-booking-system-saves-hours-every-week).",
      },
      {
        kind: "callout",
        text: "Every empty hour on your table is money you can never earn back. Reminders and deposits protect that hour.",
      },
      { kind: "h2", text: "How do you show up for \"massage near me\"?" },
      {
        kind: "p",
        text: "Local results depend on relevance, distance, and popularity. You cannot move your studio, but you fully control how relevant and trusted you look.",
      },
      {
        kind: "list",
        items: [
          "Google Business Profile: correct category (Massage Therapist or Massage Spa), exact hours, real room photos, booking link",
          "Reviews: ask after a great session, reply to every review, keep new ones coming weekly",
          "Your website: your town named naturally, fast mobile pages, services and prices in text",
        ],
      },
      {
        kind: "p",
        text: "Reviews carry special weight for massage, because trust is personal. A client is choosing who they will be alone in a room with, so recent five-star reviews calm that worry fast.",
      },
      {
        kind: "p",
        text: "Our post on how online reviews bring you more customers (https://craftlogic.live/blog/how-online-reviews-bring-you-more-customers) shows how to ask without sounding pushy. And our Google Business Profile guide (https://craftlogic.live/blog/google-business-profile-more-calls) covers the profile settings that win map taps.",
      },
      {
        kind: "p",
        text: "Speed matters too. If your booking page loads slowly on a phone, the client leaves before choosing a time. See why your website must load in under 2 seconds (https://craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds).",
      },
      { kind: "h2", text: "Marketplace listing vs. your own massage website: which brings bookings?" },
      {
        kind: "p",
        text: "Booking marketplaces and deal sites can fill a quiet Tuesday. But they own the client, take a cut of every booking, and show your competitors right beside you.",
      },
      {
        kind: "list",
        items: [
          "Who owns the client: Marketplace / deal site only \u2014 The platform; Your own website + booking \u2014 You \u2014 name, number, history",
          "Cost per booking: Marketplace / deal site only \u2014 Commission every time; Your own website + booking \u2014 No commission on repeat visits",
          "Prices shown: Marketplace / deal site only \u2014 Often discounted deals; Your own website + booking \u2014 Your real prices, your packages",
          "Reviews: Marketplace / deal site only \u2014 Locked inside the platform; Your own website + booking \u2014 Google stars next to your name",
          "Repeat bookings: Marketplace / deal site only \u2014 Client must find you again; Your own website + booking \u2014 One tap from your site or reminder",
        ],
      },
      {
        kind: "p",
        text: "Use marketplaces for first visits if you like. Then bring happy clients back through your own site, where the second and tenth booking cost you nothing extra. Wellness businesses nearby face the same choice \u2014 see how a med spa website brings more bookings (https://craftlogic.live/blog/how-a-med-spa-website-brings-more-bookings).",
      },
      { kind: "h2", text: "What does a massage website cost in 2026?" },
      {
        kind: "p",
        text: "A clean site with services, prices, and a booking link costs far less than a full custom system with therapist calendars, packages, and gift cards. The right choice depends on how many therapists you schedule.",
      },
      {
        kind: "p",
        text: "Judge it by payback, not by features. If online booking fills even two extra hours a week that used to sit empty, the site pays for itself quickly. Our guide on how much a business website costs in 2026 (https://craftlogic.live/blog/how-much-does-a-business-website-cost-in-2026) gives honest ranges, and you can see our portfolio (https://craftlogic.live/work) and services (https://craftlogic.live/#services).",
      },
      {
        kind: "callout",
        text: "Do not buy a fancy website. Buy back the empty hours on your table.",
      },
      { kind: "h2", text: "Massage website checklist: 7 steps" },
      {
        kind: "list",
        items: [
          "1. Claim and complete your Google Business Profile \u2014 category, hours, room photos, booking link.",
          "2. Put a Book Now button, prices, and address on the first phone screen.",
          "3. List every service in plain words with 30, 60, and 90 minute prices.",
          "4. Add online booking with therapist choice, reminders, and a first-visit deposit.",
          "5. Ask happy clients for a Google review before they leave, and reply to each one.",
          "6. Sell gift cards and packages on the site \u2014 they bring new clients in slow weeks.",
          "7. Test the full booking on a mid-range phone, and keep load time under 2 seconds.",
        ],
      },
      { kind: "h2", text: "Your next step" },
      {
        kind: "p",
        text: "Want to see what your massage studio could look like online before you pay anything? Claim a Free Homepage Preview at https://craftlogic.live or email info@craftlogic.live. Tell us your budget and we will shape the right plan around it. You approve the design before you commit.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      {
        kind: "p",
        text: "Does a small massage studio really need a website?",
      },
      {
        kind: "p",
        text: "Yes, if you want the \"near me\" searchers. Google Maps helps them find you, but your website shows prices, builds trust, and takes the booking while you work.",
      },
      {
        kind: "p",
        text: "Should I show my massage prices online?",
      },
      {
        kind: "p",
        text: "Yes. Clear prices by session length remove the biggest reason clients leave without booking. Clients who book already accept the price, so no-shows and counter disputes drop.",
      },
      {
        kind: "p",
        text: "How do I reduce no-shows for massage appointments?",
      },
      {
        kind: "p",
        text: "Send an automatic reminder the day before, with an easy reschedule link. For first visits, take a card or small deposit at booking \u2014 people protect appointments they have paid toward.",
      },
      {
        kind: "p",
        text: "Can clients buy gift cards from my website?",
      },
      {
        kind: "p",
        text: "Yes, and they should. Gift cards sell well before holidays and birthdays, bring first-time clients through your door, and put cash in your account before the session happens.",
      },
    ],
  },
  {
    slug: "how-nail-salon-website-gets-bookings",
    title: "How a Nail Salon Website Gets More Bookings in 2026",
    description: "See how a nail salon website turns 'near me' searches into booked manicures with clear prices, online booking, design photos and local SEO in 2026.",
    date: "December 31, 2026",
    published: "2026-12-31",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"nail salon near me\" is searched about 3.35 million times a month in the US alone (Google Ads Keyword Planner data, pulled December 2026). That puts nail salons among the most-searched local businesses in the country.",
      },
      {
        kind: "p",
        text: "Most of those searchers already know what they want. A gel set before the weekend, a pedicure today, a fill before an event. Your nail salon website either lets them book in a minute, or the salon down the street gets that chair.",
      },
      {
        kind: "image",
        src: "/blog-images/how-nail-salon-website-gets-bookings.jpg",
        alt: "Nail salon website design with navy and teal salon interior, polish shelves, pedicure chairs, phone booking calendar and five gold stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A nail client checks three things first \u2014 price, design photos, and an open time. Answer all three fast and the booking is yours.",
      },
      { kind: "h2", text: "Why do clients pick one nail salon over another?" },
      {
        kind: "p",
        text: "The search usually starts on Google Maps. A few salons show up with stars, distance, and photos. The client taps the one that looks clean, close, and well reviewed.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 research shows how fast this happens: 75% of consumers decide within 30 minutes, and 72% look at three or fewer businesses. Your salon does not get a long interview. It gets one quick comparison.",
      },
      {
        kind: "p",
        text: "Then the website decides: prices, work, and booking without calling \u2014 or they go back to the map.",
      },
      { kind: "h2", text: "What should a nail salon website show first?" },
      {
        kind: "p",
        text: "Put the booking answers on the first phone screen, without scrolling:",
      },
      {
        kind: "list",
        items: [
          "Book now button, visible at the top, not buried in a menu",
          "Services in plain words \u2014 manicure, gel, acrylic, dip, pedicure, nail art",
          "Starting prices for each service, so there are no surprises",
          "Address, parking, and today's hours, with a map link",
          "Real photos of your salon, your chairs, and your recent work",
        ],
      },
      {
        kind: "callout",
        text: "If a client has to call to learn the price, most will not call. They will book where the price is already shown.",
      },
      {
        kind: "p",
        text: "Clear prices also mean fewer price calls and no awkward talks at checkout.",
      },
      { kind: "h2", text: "How do design photos sell nail services?" },
      {
        kind: "p",
        text: "Nails are visual. A client does not buy \"acrylic set\" \u2014 she buys the almond French set she just saw in a photo. Your gallery is your menu.",
      },
      {
        kind: "p",
        text: "Group your photos by style, not by date. French, chrome, cat eye, seasonal art, short natural sets. A client who finds her exact style on your site stops shopping around.",
      },
      {
        kind: "p",
        text: "Keep it fresh and honest: real sets build trust, stock photos you cannot match create bad reviews.",
      },
      { kind: "h2", text: "Name the technician under the photo" },
      {
        kind: "p",
        text: "Clients often want the person who did that set, not just any chair. A name under each photo, linked to that technician's booking page, turns a pretty picture into a filled appointment.",
      },
      {
        kind: "p",
        text: "Regulars rebook every two to three weeks \u2014 that steady rhythm is the health of a nail salon.",
      },
      { kind: "h2", text: "How does online booking help a nail salon?" },
      {
        kind: "p",
        text: "Phone booking breaks exactly when you are busiest. Every technician is with a client, the phone rings, and the caller tries the next salon.",
      },
      {
        kind: "p",
        text: "Online booking fixes that gap. A client picks a service, a technician, and a time at 10pm from her sofa. She gets a confirmation, you get a filled slot, and nobody played phone tag.",
      },
      {
        kind: "p",
        text: "There is still room to stand out here. A 2026 study of salon and barber websites found only 41% of nail salon websites offered online booking. Adding it puts you ahead of more than half your local rivals on day one.",
      },
      { kind: "h2", text: "Reminders that cut no-shows" },
      {
        kind: "p",
        text: "Automatic text or email reminders the day before do quiet, valuable work. The client confirms or reschedules early, and you can offer the empty slot to someone on your waitlist.",
      },
      {
        kind: "p",
        text: "For long services like full acrylic sets, a small card hold or deposit for first visits makes people show up. We explain the wider time savings in our guide on how a booking system saves hours every week (https://www.craftlogic.live/blog/how-a-booking-system-saves-hours-every-week).",
      },
      { kind: "h2", text: "How do reviews and Google Maps bring nail clients?" },
      {
        kind: "p",
        text: "Reviews decide close calls. BrightLocal's 2026 survey found 97% of consumers read reviews for local businesses. A salon with fresh, answered reviews looks alive. A salon with three old reviews looks risky.",
      },
      {
        kind: "p",
        text: "Ask for the review at the right moment: right after the set is finished, while the client is looking at her nails and smiling. A short text link sent that same day works far better than a sign on the wall.",
      },
      {
        kind: "p",
        text: "Your Google Business Profile needs the same care: correct hours, real photos, services with prices, and a booking link. See getting more calls from your Google Business Profile (https://www.craftlogic.live/blog/google-business-profile-more-calls) and how online reviews bring you more customers (https://www.craftlogic.live/blog/how-online-reviews-bring-you-more-customers).",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the set is finished. Fresh reviews are the ones new clients trust.",
      },
      { kind: "h2", text: "Website vs Instagram: where do nail clients book?" },
      {
        kind: "p",
        text: "Instagram is where clients find nail ideas. It is rarely where they finish a booking. Prices hide in old captions, hours sit in a bio, and the booking link competes with every other post.",
      },
      {
        kind: "p",
        text: "Your website is where the decision closes. One page shows the price, the gallery, the reviews, and the open times together. That is the page Google can rank, and the page a client can send to a friend.",
      },
      {
        kind: "p",
        text: "Keep both, but give each its job. Let Instagram show the art. Let your website take the booking. We compare the two in website vs Instagram: where should customers find you (https://www.craftlogic.live/blog/website-vs-instagram-where-should-customers-find-you).",
      },
      { kind: "h2", text: "Generic template vs a website built for bookings" },
      {
        kind: "list",
        items: [
          "Price for a gel set: Generic template site \u2014 \"Call for pricing\"; Website built for nail bookings \u2014 Clear starting price by service",
          "Design ideas: Generic template site \u2014 A few stock photos; Website built for nail bookings \u2014 Real gallery grouped by style",
          "Booking at 10pm: Generic template site \u2014 Phone number only; Website built for nail bookings \u2014 Online booking with technician choice",
          "Trust: Generic template site \u2014 No reviews shown; Website built for nail bookings \u2014 Fresh Google reviews on the page",
          "Finding you: Generic template site \u2014 Slow, hard on phones; Website built for nail bookings \u2014 Fast on phones, clear local SEO",
        ],
      },
      {
        kind: "p",
        text: "The right column is not decoration. Each row removes one reason a ready client leaves without booking.",
      },
      { kind: "h2", text: "A 7-step checklist for your nail salon website" },
      {
        kind: "list",
        items: [
          "Show starting prices for manicure, gel, acrylic, dip, and pedicure.",
          "Add online booking with service, technician, and time in a few taps.",
          "Build a design gallery grouped by style, with technician names.",
          "Put hours, address, and parking on the first screen with a map link.",
          "Show fresh reviews and ask every happy client the same day.",
          "Make it fast on phones \u2014 most clients book from a phone, often at night.",
          "Match your Google profile to the website: same hours, services, and prices.",
        ],
      },
      {
        kind: "p",
        text: "A slow page loses the client before your gallery loads. See why your website must load in under 2 seconds (https://www.craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds) and our salon Google Maps guide (https://www.craftlogic.live/blog/how-a-salon-gets-found-on-google-maps).",
      },
      { kind: "h2", text: "What is the next step for your nail salon?" },
      {
        kind: "p",
        text: "You do not need a bigger website. You need a faster answer to price, photos, and open times \u2014 on the phone screen where 73% of local searches now start (BrightLocal, 2026).",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build business websites around bookings, not brochures. See real examples in our work (https://www.craftlogic.live/work), or explore our services (https://www.craftlogic.live/#services) to see what fits your salon.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at www.craftlogic.live and see your salon's new homepage before paying anything. Tell us your budget and your goals, and we will shape the plan around them \u2014 or reach us at info@craftlogic.live.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      { kind: "h2", text: "Do nail salons really need a website if they have Instagram?" },
      {
        kind: "p",
        text: "Yes. Instagram shows your art, but Google search and Maps are where new clients decide and book. A website holds your prices, gallery, reviews, and booking in one place Google can rank.",
      },
      { kind: "h2", text: "Should a nail salon show prices on its website?" },
      {
        kind: "p",
        text: "Yes, at least starting prices for each service. Clients compare salons quickly, and a hidden price usually means a lost booking, not a phone call.",
      },
      { kind: "h2", text: "How can a nail salon reduce no-shows?" },
      {
        kind: "p",
        text: "Online booking with automatic reminders helps most, because clients confirm or reschedule early. A small deposit or card hold for long first-visit services adds a second layer of protection.",
      },
      { kind: "h2", text: "How do clients find a nail salon on Google?" },
      {
        kind: "p",
        text: "They search \"nail salon near me\" and compare the map results by stars, distance, and photos. A complete Google Business Profile plus a fast website with clear prices wins that comparison.",
      },
    ],
  },
  {
    slug: "how-bakery-website-gets-more-orders",
    title: "How a Bakery Website Gets More Orders in 2027",
    description: "See how a bakery website turns 'bakery near me' searches into cake orders and walk-ins with clear menus, pre-orders, reviews and local SEO in 2027.",
    date: "January 1, 2027",
    published: "2027-01-01",
    readTime: "6 min read",
    author: "Muhammad Ismail",
    blocks: [
      {
        kind: "p",
        text: "\"bakery near me\" is searched about 3.35 million times a month in the US alone (Google Ads Keyword Planner data, pulled December 2026). That puts bakeries among the most-searched local businesses in the country.",
      },
      {
        kind: "p",
        text: "Those searchers are not browsing for fun. They want fresh bread this morning, a birthday cake this weekend, or croissants on the way to work. Your bakery website either answers fast, or the bakery down the street gets that order.",
      },
      {
        kind: "image",
        src: "/blog-images/how-bakery-website-gets-more-orders.jpg",
        alt: "Bakery website design with navy and teal bakery interior, glass counter with croissants cakes and cupcakes, bread shelves, phone cake pre-order screen and five gold stars",
      },
      {
        kind: "p",
        text: "By Muhammad Ismail, founder of CRAFTLOGIC.",
      },
      {
        kind: "callout",
        text: "A bakery customer checks three things first \u2014 what is fresh today, what a cake costs, and how to order ahead. Answer all three fast and the order is yours.",
      },
      { kind: "h2", text: "Why do customers pick one bakery over another?" },
      {
        kind: "p",
        text: "The search usually starts on Google Maps. A few bakeries show up with stars, distance, opening hours, and photos. The customer taps the one that looks fresh, close, and open now.",
      },
      {
        kind: "p",
        text: "BrightLocal's 2026 research shows how fast this happens: 75% of consumers decide within 30 minutes, and 72% look at three or fewer businesses. Your bakery does not get a long interview. It gets one quick comparison.",
      },
      { kind: "h2", text: "What should a bakery website show first?" },
      {
        kind: "p",
        text: "Put the buying answers on the first phone screen, without scrolling:",
      },
      {
        kind: "list",
        items: [
          "Order ahead button, visible at the top, not buried in a menu",
          "Today's menu in plain words \u2014 breads, pastries, cakes, sandwiches, drinks",
          "Starting prices for cakes and popular items, so there are no surprises",
          "Address, parking, and today's hours, with a map link",
          "Real photos of your counter, your bread, and your recent cakes",
        ],
      },
      {
        kind: "callout",
        text: "If a customer has to call to learn the price of a birthday cake, most will not call. They will order where the price is already shown.",
      },
      { kind: "h2", text: "How does a clear menu sell more every day?" },
      {
        kind: "p",
        text: "A bakery menu changes with the day and the season. Your website should make that easy to follow, not hard. Group items the way customers think: fresh bread, morning pastries, cakes to order, and drinks.",
      },
      {
        kind: "p",
        text: "Name what makes each item special in one short line. \"Sourdough, baked at 6am\" sells better than a plain product name. A small \"baked today\" note builds trust that the food is fresh.",
      },
      {
        kind: "p",
        text: "Mark the items people search for by name. Searches like \"gluten free bakery near me\" run about 74,000 a month in the US, and \"custom cakes near me\" about 40,500 a month (Google Ads data, December 2026). If you bake those items, say so clearly on the page.",
      },
      { kind: "h2", text: "Show allergen and dietary answers clearly" },
      {
        kind: "p",
        text: "Gluten-free, vegan, and nut-free questions stop orders when they go unanswered. A short, honest note under each group \u2014 what you can make, and what may share equipment with \u2014 helps customers order with confidence.",
      },
      { kind: "h2", text: "How do custom cake photos win bigger orders?" },
      {
        kind: "p",
        text: "A custom cake is a considered purchase. The customer is trusting you with a birthday, a wedding, or a family celebration. Photos of your real work carry that trust.",
      },
      {
        kind: "p",
        text: "Group your gallery by occasion, not by date: birthday cakes, wedding cakes, cupcakes, and celebration cakes. A customer who finds a cake close to what she imagined stops shopping around and starts asking about dates.",
      },
      {
        kind: "callout",
        text: "Every cake photo should answer three things \u2014 how big, how many servings, and from what price.",
      },
      { kind: "h2", text: "How does online pre-ordering help a bakery?" },
      {
        kind: "p",
        text: "The morning rush is when phone orders break. The counter queue is long, the ovens need attention, and the phone rings unanswered. That caller orders from the next bakery.",
      },
      {
        kind: "p",
        text: "Online pre-ordering fixes that gap. A customer orders bread and pastries the night before, picks a pickup time, and pays or reserves in a few taps. She skips the queue, and you bake with a clearer picture of the day.",
      },
      {
        kind: "p",
        text: "For custom cakes, a simple order form does the same work: date, size, flavour, message on the cake, and a photo reference. You reply with a quote when the rush is over, with every detail already in front of you. We explain the wider time savings in our guide on how a booking system saves hours every week (https://www.craftlogic.live/blog/how-a-booking-system-saves-hours-every-week).",
      },
      { kind: "h2", text: "How do reviews and Google Maps bring bakery customers?" },
      {
        kind: "p",
        text: "Reviews decide close calls. BrightLocal's 2026 survey found 97% of consumers read reviews for local businesses. A bakery with fresh, answered reviews looks loved. A bakery with three old reviews looks risky.",
      },
      {
        kind: "p",
        text: "Ask at the right moment: when a customer collects a cake and smiles, or when a regular praises the bread. A short text link sent that same day works far better than a sign by the till.",
      },
      {
        kind: "p",
        text: "Your Google Business Profile needs the same care: correct hours, fresh counter photos, your menu, and an order link. See getting more calls from your Google Business Profile (https://www.craftlogic.live/blog/google-business-profile-more-calls) and how online reviews bring you more customers (https://www.craftlogic.live/blog/how-online-reviews-bring-you-more-customers).",
      },
      {
        kind: "callout",
        text: "Ask for the review on the day the cake is collected. Fresh reviews are the ones new customers trust.",
      },
      { kind: "h2", text: "Website vs Instagram: where do bakery orders close?" },
      {
        kind: "p",
        text: "Instagram is where customers fall in love with your cakes. It is rarely where they finish an order. Prices hide in old captions, hours sit in a bio, and the order link competes with every other post.",
      },
      {
        kind: "p",
        text: "Your website is where the decision closes. One page shows the menu, the cake gallery, the reviews, and the order button together. That is the page Google can rank. We compare both in website vs Instagram: where should customers find you (https://www.craftlogic.live/blog/website-vs-instagram-where-should-customers-find-you).",
      },
      { kind: "h2", text: "Generic template vs a website built for bakery orders" },
      {
        kind: "list",
        items: [
          "Price of a birthday cake: Generic template site \u2014 \"Call for pricing\"; Website built for bakery orders \u2014 Starting price by size and servings",
          "What is fresh today: Generic template site \u2014 Old menu PDF; Website built for bakery orders \u2014 Today's menu, updated in minutes",
          "Ordering ahead: Generic template site \u2014 Phone number only; Website built for bakery orders \u2014 Online pre-order with pickup time",
          "Trust: Generic template site \u2014 No reviews shown; Website built for bakery orders \u2014 Fresh Google reviews on the page",
          "Finding you: Generic template site \u2014 Slow, hard on phones; Website built for bakery orders \u2014 Fast on phones, clear local SEO",
        ],
      },
      {
        kind: "p",
        text: "The right column is not decoration. Each row removes one reason a ready customer leaves without ordering.",
      },
      { kind: "h2", text: "A 7-step checklist for your bakery website" },
      {
        kind: "list",
        items: [
          "Show starting prices for cakes by size, plus your popular daily items.",
          "Add online pre-ordering with pickup times for bread, pastries, and cakes.",
          "Build a cake gallery grouped by occasion, with servings and prices.",
          "Put hours, address, and parking on the first screen with a map link.",
          "Show fresh reviews and ask every happy customer the same day.",
          "Make it fast on phones \u2014 most customers search and order from a phone.",
          "Match your Google profile to the website: same hours, menu, and prices.",
        ],
      },
      {
        kind: "p",
        text: "A slow page loses the customer before your cake gallery loads. See why your website must load in under 2 seconds (https://www.craftlogic.live/blog/why-your-website-must-load-in-under-2-seconds), our coffee shop website guide (https://www.craftlogic.live/blog/how-coffee-shop-website-gets-orders), and what to put on a restaurant website (https://www.craftlogic.live/blog/what-to-put-on-a-restaurant-website).",
      },
      { kind: "h2", text: "What is the next step for your bakery?" },
      {
        kind: "p",
        text: "You do not need a bigger website. You need a faster answer to menu, price, and ordering \u2014 on the phone screen where 73% of local searches now start (BrightLocal, 2026).",
      },
      {
        kind: "p",
        text: "At CRAFTLOGIC, we build business websites around orders, not brochures. See real examples in our work (https://www.craftlogic.live/work), or explore our services (https://www.craftlogic.live/#services) to see what fits your bakery.",
      },
      {
        kind: "p",
        text: "Claim a Free Homepage Preview at www.craftlogic.live and see your bakery's new homepage before paying anything. Tell us your budget and your goals, and we will shape the plan around them \u2014 or reach us at info@craftlogic.live.",
      },
      { kind: "h2", text: "Frequently Asked Questions" },
      { kind: "h2", text: "Do bakeries really need a website if they have Instagram?" },
      {
        kind: "p",
        text: "Yes. Instagram shows your cakes, but Google search and Maps are where new customers decide and order. A website holds your menu, prices, reviews, and pre-ordering in one place Google can rank.",
      },
      { kind: "h2", text: "Should a bakery show cake prices on its website?" },
      {
        kind: "p",
        text: "Yes, at least starting prices by size and servings. Customers compare bakeries quickly, and a hidden price usually means a lost order, not a phone call.",
      },
      { kind: "h2", text: "How can a bakery reduce waste and missed orders?" },
      {
        kind: "p",
        text: "Online pre-ordering helps most, because you bake against real demand instead of guessing. A small deposit for large custom cakes confirms the order before you buy ingredients.",
      },
      { kind: "h2", text: "How do customers find a bakery on Google?" },
      {
        kind: "p",
        text: "They search \"bakery near me\" and compare the map results by stars, distance, hours, and photos. A complete Google Business Profile plus a fast website with a clear menu wins that comparison.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getAllPosts(): Post[] {
  return [...POSTS].sort((a, b) => (a.published < b.published ? 1 : -1));
}
