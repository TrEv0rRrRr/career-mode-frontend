import Account from '@/components/settings-page/components/Account.tsx';
import Career from '@/components/settings-page/components/Career.tsx';
import Preferences from '@/components/settings-page/components/Preferences.tsx';

const Settings = () => {
  return (
    <div className='flex flex-col gap-5'>
      <div className='flex flex-col gap-2'>
        <h1 className='text-2xl font-semibold'>Settings</h1>
        {/* Texto a cambiar xd */}
        <p className='text-muted'>Settings and options</p>
      </div>

      <div className='flex flex-col gap-5'>
        <Account />

        <Career />

        <Preferences />
      </div>
    </div>
  );
};

export default Settings;
