import { Moon, Sun } from 'lucide-react';
import CareersSelector from './careers-selector/components/CareersSelector.tsx';

interface HeaderProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className='flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface px-4 sm:px-6'>
      <h1 className='text-base font-semibold'>Career Mode</h1>

      <div className='flex items-center gap-2 sm:gap-3'>
        <CareersSelector />

        <button
          type='button'
          onClick={onToggleTheme}
          title={
            theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          }
          aria-label={
            theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
          }
          className='flex size-9 shrink-0 items-center justify-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-foreground'
        >
          {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  );
}
