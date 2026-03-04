import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/hooks/useTheme";

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Certifications", "GitHub", "Contact"];

interface NavbarProps {
  dark: boolean;
  toggleTheme: () => void;
  activeSection: string;
}

const Navbar = ({ dark, toggleTheme, activeSection }: NavbarProps) => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/50 bg-background/80 transition-all duration-500">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-display font-semibold tracking-tight text-foreground flex items-baseline gap-1 group">
          Vikas Jadav
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block translate-y-0.5 group-hover:scale-150 transition-transform duration-300" />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`nav-link text-[13px] tracking-wide transition-all duration-300 relative ${
                activeSection === item.toLowerCase()
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-foreground transition-all duration-300 ${
                  activeSection === item.toLowerCase() ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
          <ThemeToggle dark={dark} toggle={toggleTheme} />
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle dark={dark} toggle={toggleTheme} />
          <button onClick={() => setOpen(!open)} className="p-2 text-foreground">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md overflow-hidden transition-all duration-500 ease-in-out ${
          open ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 py-4 gap-1">
          {navItems.map((item, i) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className={`text-sm py-2.5 transition-all duration-300 ${
                activeSection === item.toLowerCase() ? "text-foreground font-medium translate-x-2" : "text-muted-foreground hover:translate-x-1"
              }`}
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
