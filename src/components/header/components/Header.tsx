import CareersSelector from '../shared/ui/CareersSelector.tsx';
import ThemeSelector from '../shared/ui/ThemeSelector.tsx';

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

        <ThemeSelector onToggleTheme={onToggleTheme} theme={theme} />
      </div>
    </header>
  );
}
