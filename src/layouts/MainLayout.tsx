import { Header } from '@/components/header/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { applyAccentColor, getStoredAccentColor } from '@/helpers/accentColor';
import { useEffect, useState } from 'react';
import { Outlet } from 'react-router';

export function MainLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const accentColor = getStoredAccentColor();
    if (accentColor) applyAccentColor(accentColor);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className='flex h-screen overflow-hidden bg-background'>
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((current) => !current)}
      />

      <div className='flex min-w-0 flex-1 flex-col'>
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main className='min-h-0 flex-1 overflow-y-auto p-6'>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
