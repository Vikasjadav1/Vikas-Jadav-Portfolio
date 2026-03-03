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
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-border/50 bg-background/80">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <a href="#home" className="text-lg font-display font-semibold tracking-tight text-foreground flex items-baseline gap-1">
          Vikas Jadav
          <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 inline-block translate-y-0.5" />
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-[13px] tracking-wide transition-colors duration-300 ${
                activeSection === item.toLowerCase()
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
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

      {open && (
        <div className="lg:hidden border-t border-border/50 bg-background/95 backdrop-blur-md">
          <div className="flex flex-col px-6 py-4 gap-1">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={`text-sm py-2.5 transition-colors ${
                  activeSection === item.toLowerCase() ? "text-foreground font-medium" : "text-muted-foreground"
                }`}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
