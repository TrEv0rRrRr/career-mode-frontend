import Account from '@/components/settings-page/components/Account.tsx';
import Career from '@/components/settings-page/components/Career.tsx';
import Preferences from '@/components/settings-page/components/Preferences.tsx';
import { Settings2 } from 'lucide-react';

const Settings = () => {
  return (
    <div className='flex w-full flex-col'>
      <header className='flex items-center gap-4 border-b border-border pb-6'>
        <Settings2
          size={26}
          className='shrink-0 text-primary'
          aria-hidden='true'
        />
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
            Personalize
          </p>
          <h1 className='mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
            Settings
          </h1>
          <p className='mt-1 text-sm text-muted'>
            Manage your account, career, and appearance.
          </p>
        </div>
      </header>

      <div className='divide-y divide-border'>
        <div className='py-6'>
          <Account />
        </div>

        <div className='py-6'>
          <Career />
        </div>

        <div className='py-6'>
          <Preferences />
        </div>
      </div>
    </div>
  );
};

export default Settings;
