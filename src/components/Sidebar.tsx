import {
  ArrowLeftRight,
  BriefcaseBusiness,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flag,
  Landmark,
  LayoutDashboard,
  Settings,
  Shield,
  Trophy,
  UserRound,
  Users,
} from 'lucide-react';
import { NavLink } from 'react-router';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  {
    title: 'GENERAL',
    items: [
      { label: 'Dashboard', path: '/', icon: LayoutDashboard },
      { label: 'Clubs', path: '/clubs', icon: Shield },
      { label: 'National Teams', path: '/national-teams', icon: Flag },
      { label: 'Players', path: '/players', icon: Users },
      { label: 'Managers', path: '/managers', icon: UserRound },
      { label: 'Stadiums', path: '/stadiums', icon: Landmark },
    ],
  },
  {
    title: 'COMPETITIONS',
    items: [
      { label: 'Competitions', path: '/competitions', icon: Trophy },
      { label: 'Calendar', path: '/calendar', icon: CalendarDays },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Office', path: '/office', icon: BriefcaseBusiness },
      { label: 'Transfers', path: '/transfers', icon: ArrowLeftRight },
      { label: 'Settings', path: '/settings', icon: Settings },
    ],
  },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <aside
      className={`sticky top-0 flex h-screen shrink-0 flex-col border-r border-border bg-surface transition-[width] duration-200 ${
        collapsed ? 'w-18' : 'w-60'
      }`}
    >
      {/* Brand */}
      <div className='flex h-16 items-center gap-3 border-b border-border px-5'>
        <div className='flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground'>
          <Trophy size={19} />
        </div>

        {!collapsed && (
          <span className='whitespace-nowrap text-sm font-bold tracking-wide'>
            CAREER MODE
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className='flex-1 space-y-6 overflow-y-auto px-3 py-5'>
        {navigation.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <p className='mb-2 px-3 text-[10px] font-semibold tracking-widest text-muted'>
                {section.title}
              </p>
            )}

            <div className='space-y-1'>
              {section.items.map(({ label, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  title={collapsed ? label : undefined}
                  className={({ isActive }) =>
                    `flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors ${
                      isActive
                        ? 'bg-primary/10 font-medium text-primary'
                        : 'text-muted hover:bg-elevated hover:text-foreground'
                    } ${collapsed ? 'justify-center' : ''}`
                  }
                >
                  <Icon size={19} className='shrink-0' />

                  {!collapsed && <span>{label}</span>}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Collapse button */}
      <div className='border-t border-border p-3'>
        <button
          type='button'
          onClick={onToggle}
          className={`flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-muted transition-colors hover:bg-elevated hover:text-foreground ${
            collapsed ? 'justify-center' : ''
          }`}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}
          {!collapsed && <span>Collapse sidebar</span>}
        </button>
      </div>
    </aside>
  );
}
