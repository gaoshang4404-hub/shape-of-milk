import Link from "next/link";

const footerLinks = [
  { href: "/contact", label: "Contact Us" },
  { href: "/instagram", label: "Instagram" },
  { href: "/tiktok", label: "TikTok" },
  { href: "/redbook", label: "Red Book" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="w-full max-w-[1920px] mx-auto px-6 lg:px-10 py-10 lg:py-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-8">
          {/* Navigation */}
          <nav className="flex flex-wrap gap-6 lg:gap-8">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs tracking-wide text-muted-foreground gm-transition hover:opacity-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-muted-foreground tracking-wide">
            © {new Date().getFullYear()} SHAPE OF MILK
          </p>
        </div>
      </div>
    </footer>
  );
}
