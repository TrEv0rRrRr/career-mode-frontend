import { Moon, Sun } from 'lucide-react';

interface ThemeSelectorProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const ThemeSelector = ({ theme, onToggleTheme }: ThemeSelectorProps) => {
  return (
    <button
      type='button'
      onClick={onToggleTheme}
      title={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      aria-label={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      className='flex size-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-foreground cursor-pointer'
    >
      {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
    </button>
  );
};

export default ThemeSelector;
