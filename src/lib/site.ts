export const site = {
  name: "Jaime Yee II",
  shortName: "Jaime Yee",
  initials: "JY",
  role: "IT Student · Developer & Designer · Virtual Assistant",
  description:
    "Jaime Yee II builds and designs digital products — and keeps the day-to-day work behind them running. Portfolio, resume, and notes from a 4th-year BS Information Technology student in Pangasinan, Philippines.",
  url: "https://jaimeyee.online",
  email: "jaimeyeev.2@gmail.com",
  location: "Pangasinan, Philippines",

  // [ ] Paste the Cloudflare Web Analytics token here to turn on privacy-first,
  // cookieless analytics. Until it is set the site loads no analytics at all,
  // the consent banner stays hidden, and the privacy policy says so.
  // Cloudflare dashboard -> Web Analytics -> add a site -> copy the token.
  analyticsToken: "",

  // Shown on the contact card and in the footer. Empty hides the link.
  linkedin: "https://www.linkedin.com/in/jaime-yee29/",

  // Shown in the footer. Empty hides the link.
  github: "https://github.com/Dev-YeeJ",

  // [ ] Drop the exported PDF at `public/resume.pdf`, then set this to
  // "/resume.pdf". Every resume link stays hidden while it is empty.
  resumeHref: "",
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Design", href: "/design" },
  { label: "Experience", href: "/experience" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" },
] as const;
