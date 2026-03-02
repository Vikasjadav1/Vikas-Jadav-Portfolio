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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl">
      <div className="backdrop-blur-xl bg-background/80 border border-border rounded-2xl px-6 py-3 flex items-center justify-between shadow-lg shadow-primary/5">
        <a href="#home" className="text-lg font-display font-bold tracking-tight">
          <span className="gradient-text">VJ</span>
        </a>

        <div className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`px-3 py-1.5 rounded-lg text-[13px] transition-all duration-300 ${
                activeSection === item.toLowerCase()
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {item}
            </a>
          ))}
          <div className="ml-2">
            <ThemeToggle dark={dark} toggle={toggleTheme} />
          </div>
        </div>

        <div className="flex lg:hidden items-center gap-3">
          <ThemeToggle dark={dark} toggle={toggleTheme} />
          <button onClick={() => setOpen(!open)} className="p-2 text-foreground">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-2 backdrop-blur-xl bg-background/95 border border-border rounded-2xl shadow-lg overflow-hidden lg:hidden">
          <div className="flex flex-col p-3 gap-0.5">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className={`px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  activeSection === item.toLowerCase()
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:bg-muted"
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
