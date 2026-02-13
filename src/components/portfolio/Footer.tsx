import { Github, Linkedin, Instagram, Heart } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/40 py-10 px-6">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground flex items-center gap-1">
        Made with <Heart className="w-3.5 h-3.5 text-accent fill-accent" /> by{" "}
        <span className="font-semibold text-foreground">Vikas Jadav</span>
      </p>
      <div className="flex items-center gap-4">
        {[Github, Linkedin, Instagram].map((Icon, i) => (
          <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors">
            <Icon className="w-4 h-4" />
          </a>
        ))}
      </div>
      <p className="text-xs text-muted-foreground">© 2026 All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
