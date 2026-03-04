import { Github, Linkedin, Instagram, ArrowUpRight, Heart } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/Vikasjadav1" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/vikas-jadav-83605b318" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => (
  <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand */}
        <div className="space-y-4">
          <a href="#home" className="text-xl font-display font-semibold tracking-tight text-foreground flex items-baseline gap-1 group">
            Vikas Jadav
            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block translate-y-0.5 group-hover:scale-150 transition-transform duration-300" />
          </a>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Full-stack developer passionate about building impactful digital experiences with modern technologies.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">Quick Links</h4>
          <nav className="flex flex-col gap-2.5">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-all duration-300 flex items-center gap-1 group w-fit hover:translate-x-1"
              >
                {link.label}
                <ArrowUpRight className="w-3 h-3 opacity-0 -translate-y-0.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300" />
              </a>
            ))}
          </nav>
        </div>

        {/* Connect */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-medium">Connect</h4>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110 hover:-translate-y-1"
                aria-label={s.label}
              >
                <s.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
          <a
            href="mailto:vikassen472@gmail.com"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 block"
          >
            vikassen472@gmail.com
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} Vikas Jadav. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          Built with <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" /> using React & Tailwind
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
