import { Moon, Sun } from "lucide-react";
import { useLocation } from "react-router";

interface HeaderProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/teams": "Teams",
  "/players": "Players",
  "/managers": "Managers",
  "/competitions": "Competitions",
  "/calendar": "Calendar",
  "/transfers": "Transfers",
  "/settings": "Settings",
};

export function Header({ theme, onToggleTheme }: HeaderProps) {
  const location = useLocation();

  const title = pageTitles[location.pathname] ?? "Career Mode";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-6">
      <h1 className="text-base font-semibold">{title}</h1>

      <div className="flex items-center gap-3">
        <span className="hidden text-xs text-muted sm:block">
          Season 2026/27
        </span>

        <button
          type="button"
          onClick={onToggleTheme}
          title={
            theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
          }
          className="flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-foreground"
        >
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  );
}
