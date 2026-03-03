import { useState, useEffect } from "react";
import { Moon, Sun } from "lucide-react";

export const useTheme = () => {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
};

export const ThemeToggle = ({ dark, toggle }: { dark: boolean; toggle: () => void }) => (
  <button
    onClick={toggle}
    className="p-2 rounded-lg bg-muted hover:bg-accent transition-colors duration-300 cursor-pointer"
    aria-label="Toggle theme"
  >
    {dark ? <Sun className="w-4 h-4 text-foreground" /> : <Moon className="w-4 h-4 text-foreground" />}
  </button>
);
