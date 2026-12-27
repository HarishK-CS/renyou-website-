// Everything the pages show lives here: one config record, and the text the pages share.

export const config = {
  launch: "early" as "early" | "live",
  siteUrl: "https://renyou.in",
  supportEmail: "support@renyou.in",
  company: "Altafera Technologies Private Limited",
  address: "46/4, 2nd Floor, Novel Tech Park, GB Palya, Bommanahalli, Bengaluru - 560068, Karnataka, India",
  storeLinks: { appStore: "", googlePlay: "" },
  // Full addresses of our social accounts. An empty one is not shown anywhere.
  social: { instagram: "https://www.instagram.com/renyou.social", facebook: "https://www.facebook.com/renyou.social", youtube: "https://www.youtube.com/@Renyou.social", x: "" },
  plans: {
    free: { blindMinutes: 5, matchMinutes: 30 },
    plus: {
      blindMinutes: 15, matchMinutes: 60, price: "149", period: "month",
      // What you can buy, longest first. intro: an introductory price, shown with that label.
      // soon: not in the app yet, shown as "Coming soon".
      offers: [
        { name: "3 Month", months: 3, price: 299, per: "About ₹100 a month", line: "For when you know what you're looking for", best: true, intro: true, soon: false },
        { name: "1 Month", months: 1, price: 149, per: "₹149 a month", line: "For when you're just getting started", best: false, intro: true, soon: false },
        { name: "1 Week", months: 0, price: 99, per: "₹99 a week", line: "For when you want to try it first", best: false, intro: true, soon: false },
      ],
    },
    topUps: [5, 15, 30],
  },
  lastUpdated: "17 December 2026",
};

// What the Updates page shows: one entry per video or picture, newest first.
//   kind "youtube":   url is the video's YouTube address (watch, youtu.be or shorts)
//   kind "instagram": url is the post's or reel's Instagram address
//   kind "image":     url is a picture under /public (for example "/media/launch.jpg") or a full address;
//                     link, if given, is where a click on it leads
// The entry marked pinned: true shows large at the top of the page. With none marked, the first one does.
export type MediaItem = { kind: "youtube" | "instagram" | "image"; url: string; title: string; pinned?: boolean; link?: string };
export const media: MediaItem[] = [
  { kind: "instagram", url: "https://www.instagram.com/p/DhX4GYDyiQI/", title: "Latest from Renyou on Instagram", pinned: true },
];

export const tagline = "Every great story begins with a hello.";

// What a link to a page shows when it is shared: its own title, text and address, and the share picture.
// A page's share settings replace the layout's whole, so every field is given here.
export const share = (title: string, description: string, path: string) => ({
  openGraph: {
    type: "website" as const, siteName: "Renyou", locale: "en_IN", title, description, url: path,
    images: [{ url: "/brand/renyou-share.png", width: 1200, height: 630, alt: `Renyou. ${tagline}` }],
  },
  twitter: { card: "summary_large_image" as const, title, description, images: ["/brand/renyou-share.png"] },
});

export const safety = [
  { icon: "check", title: "Every profile checked by a person", text: "Before your first call, you take a selfie with a pose and a real person checks it." },
  { icon: "eye", title: "Nothing personal, until you both choose", text: "No names or photos until you both choose. Your profile opens only to a match." },
  { icon: "flag", title: "Report or block, any time", text: "If something feels off, report or block the person. Our team reviews every report." },
  { icon: "pin", title: "Your city, never your location", text: "We only use the city you're in. Your exact location is never shown to anyone." },
  { icon: "shield", title: "Adults only", text: "Renyou is for people aged 18 and over. We check before anyone joins a call." },
] as const;

export const faqs = [
  { q: "What is Renyou?", a: "Renyou is a voice-first dating app for adults in India. You start with a short voice-first call. Names and photos come later, only if you both choose." },
  { q: "What's a voice-first call?", a: "A short voice call with someone you've been matched with, where neither of you sees the other's name or photo." },
  { q: "What happens after a call?", a: "You each choose “Felt a spark” or “Not my vibe”. If you both felt a spark, you match, see each other's profiles and can chat and call." },
  { q: "What is Renyou Hour?", a: "A set window when everyone in your city is on at once, for example 9 to 11 pm every night in Bengaluru." },
  { q: "Is Renyou free?", a: "Yes. Free members get 5 minutes of voice-first calls every day and 30 minutes with each match. Renyou Plus gives you 15 minutes a day and 60 minutes with each match." },
  { q: "Which cities is Renyou in?", a: "Bengaluru first, with more cities coming. Join the list and we'll tell you when Renyou opens near you." },
  { q: "How does verification work?", a: "Before your first call, you take a selfie with a pose and a real person checks it. You need to be 18 or over." },
  { q: "How do I delete my account?", a: "In the app, go to Settings, then Danger zone. If you can't open the app, use the form on our account deletion page." },
];

// The help centre: grouped questions. Each answer opens with a direct reply, then detail.
export const help = [
  {
    group: "The basics",
    items: [
      { q: "What is Renyou?", a: "Renyou is a voice-first dating app for adults in India. You're matched without names or photos, talk on a short voice call, and reveal who you are only when you both choose." },
      { q: "What is a voice-first call?", a: "A voice-first call is a short call where neither person sees a name or a photo. It is how every conversation on Renyou starts." },
      { q: "How does matching work?", a: "After a voice-first call, you each choose “Felt a spark” or “Not my vibe”. If you both felt a spark, you match. Then you can see each other's profiles, chat and call." },
      { q: "What is Renyou Hour?", a: "Renyou Hour is a set window when everyone in your city is on the app at once, for example 9 to 11 pm every night in Bengaluru. More people on together means shorter waits." },
    ],
  },
  {
    group: "Joining",
    items: [
      { q: "Who can join?", a: "Adults aged 18 and over with an Indian mobile number. Renyou opens city by city, starting with Bengaluru." },
      { q: "How does verification work?", a: "A real person checks every profile. Before your first call you take a selfie with a pose, and our team checks it." },
      { q: "Which cities is Renyou in?", a: "Bengaluru first, with more cities coming. Join the list and we'll let you know when Renyou opens near you." },
      { q: "Which languages does Renyou support?", a: "English at launch. Hindi and Kannada are planned." },
    ],
  },
  {
    group: "Plans and payments",
    items: [
      { q: "What does Renyou cost?", a: "Renyou is free to use. Free members get 5 minutes of voice-first calls every day and 30 minutes with each match. Renyou Plus gives 15 minutes a day and 60 minutes with each match. Prices include GST." },
      { q: "What are top-ups?", a: "Top-ups add extra minutes: 5, 15 or 30 minutes. Each top-up shows how long you have to use it before you buy." },
      { q: "How do refunds work?", a: "Refunds follow our Subscription, Cancellation and Refund policy. Write to support@renyou.in and we'll help." },
    ],
  },
  {
    group: "Safety and your account",
    items: [
      { q: "How do I report or block someone?", a: "You can report or block a person at any time from the call, the chat or their profile. Our team reviews every report." },
      { q: "What can other people see about me?", a: "Nothing personal before you both choose. No names or photos until you both felt a spark, and only your city, never your exact location." },
      { q: "How do I delete my account?", a: "In the app, go to Settings, then Danger zone. If you can't open the app, use the form on the account deletion page. Your data is deleted within 30 days." },
    ],
  },
];

export const policies = [
  { slug: "terms-and-conditions", title: "Terms and Conditions" },
  { slug: "terms-short", title: "Terms in short" },
  { slug: "security-and-privacy-policy", title: "Security and Privacy Policy" },
  { slug: "privacy-preferences", title: "Privacy Preferences" },
  { slug: "cookie-policy", title: "Cookie Policy" },
  { slug: "community-guidelines", title: "Community Guidelines" },
  { slug: "safety-tips", title: "Safety Tips" },
  { slug: "safety-centre", title: "Safety Centre" },
  { slug: "payment-policy", title: "Payment Policy" },
  { slug: "subscription-cancellation-and-refund", title: "Subscription, Cancellation and Refund" },
  { slug: "data-retention-schedule", title: "Data Retention Schedule" },
  { slug: "law-enforcement-request-policy", title: "Law Enforcement Request Policy" },
];
