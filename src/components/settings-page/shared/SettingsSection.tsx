import { ChevronDown, type LucideIcon } from 'lucide-react';
import { type ReactNode } from 'react';

interface SettingsSectionProps {
  SectionIcon: LucideIcon;
  sectionName: string;
  sectionDescription: string;
  children: ReactNode;
  isExpanded: boolean;
  setIsExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

const SettingsSection = ({
  sectionName,
  sectionDescription,
  SectionIcon,
  children,
  isExpanded,
  setIsExpanded,
}: SettingsSectionProps) => {
  const id = `${sectionName.toLowerCase()}-content`;

  return (
    <section>
      <button
        type='button'
        aria-expanded={isExpanded}
        aria-controls={id}
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className='flex w-full cursor-pointer items-center gap-4 text-left'
      >
        <div className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
          <SectionIcon size={23} aria-hidden='true' />
        </div>
        <div className='flex-1'>
          <h2 className='text-xl font-semibold text-foreground'>
            {sectionName}
          </h2>
          <p className='mt-1 text-sm text-muted'>{sectionDescription}</p>
        </div>
        <ChevronDown
          size={20}
          aria-hidden='true'
          className={`shrink-0 text-muted transition-transform duration-300 ${
            isExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        id={id}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'mt-5 grid-rows-[1fr]' : 'mt-0 grid-rows-[0fr]'
        }`}
      >
        <div className='min-h-0 overflow-hidden'>{children}</div>
      </div>
    </section>
  );
};

export default SettingsSection;
