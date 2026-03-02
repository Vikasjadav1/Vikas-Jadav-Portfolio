import { Github, Linkedin, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10 px-6">
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        © 2026 <span className="font-display font-semibold text-foreground">Vikas Jadav</span>
      </p>
      <div className="flex items-center gap-2">
        {[
          { Icon: Github, href: "https://github.com/Vikasjadav1" },
          { Icon: Linkedin, href: "https://linkedin.com/in/Vikas-Jadav" },
          { Icon: Instagram, href: "#" },
        ].map(({ Icon, href }, i) => (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200"
          >
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
