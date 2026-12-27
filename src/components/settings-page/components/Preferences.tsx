import {
  ACCENT_COLORS,
  getStoredAccentColor,
  normalizeHexColor,
  saveAccentColor,
} from '@/helpers/accentColor';
import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import SettingsSection from '../shared/SettingsSection.tsx';

const Preferences = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const [accentColor, setAccentColor] = useState(
    () => getStoredAccentColor() ?? ACCENT_COLORS[0].value,
  );

  const [customColorDraft, setCustomColorDraft] = useState(accentColor);

  const updateAccentColor = (color: string) => {
    const normalizedColor = color.toUpperCase();
    setAccentColor(normalizedColor);
    setCustomColorDraft(normalizedColor);
    saveAccentColor(normalizedColor);
  };

  const handleCustomColorInput = (value: string) => {
    setCustomColorDraft(value);
    const normalizedColor = normalizeHexColor(value);
    if (!normalizedColor) return;

    setAccentColor(normalizedColor);
    saveAccentColor(normalizedColor);
  };

  const isCustomColorValid = normalizeHexColor(customColorDraft) !== null;

  return (
    <SettingsSection
      sectionName='Preferences'
      sectionDescription='Customize your interface and personalize your experience.'
      SectionIcon={SlidersHorizontal}
      isExpanded={isExpanded}
      setIsExpanded={setIsExpanded}
    >
      <div className='space-y-5'>
        <fieldset>
          <legend className='mb-3 text-sm font-semibold text-foreground'>
            Accent color
          </legend>
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-4'>
            {ACCENT_COLORS.map(({ name, value }) => {
              const isSelected = accentColor === value;

              return (
                <button
                  key={name}
                  type='button'
                  aria-pressed={isSelected}
                  onClick={() => updateAccentColor(value)}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    isSelected
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-background hover:border-primary/50'
                  }`}
                >
                  <span
                    className='size-7 shrink-0 rounded-full border border-black/10'
                    style={{ backgroundColor: value }}
                    aria-hidden='true'
                  />
                  <span className='text-sm font-medium text-foreground'>
                    {name}
                  </span>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className='rounded-xl border border-border bg-background p-4'>
          <h3 className='text-sm font-semibold text-foreground'>
            Custom color
          </h3>
          <p className='mt-1 text-xs text-muted'>
            Choose a color or enter a hex value (#RGB or #RRGGBB).
          </p>
          <div className='mt-3 flex flex-wrap items-center gap-3'>
            <label className='flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border px-3 text-sm font-medium text-foreground'>
              <span>Pick a color</span>
              <input
                type='color'
                aria-label='Pick a custom accent color'
                value={accentColor}
                onChange={(event) => updateAccentColor(event.target.value)}
                className='size-6 cursor-pointer rounded border-0 bg-transparent p-0'
              />
            </label>
            <label className='flex items-center gap-2 text-sm text-muted'>
              <span>Hex</span>
              <input
                type='text'
                value={customColorDraft}
                onChange={(event) => handleCustomColorInput(event.target.value)}
                onBlur={() => {
                  const normalizedColor = normalizeHexColor(customColorDraft);
                  if (normalizedColor) setCustomColorDraft(normalizedColor);
                }}
                aria-label='Custom accent color in hex'
                aria-invalid={!isCustomColorValid}
                maxLength={7}
                placeholder='#A1B2C3'
                className='h-10 w-28 rounded-lg border border-border bg-surface px-3 font-mono text-sm text-foreground outline-none focus:border-primary'
              />
            </label>
          </div>
          {!isCustomColorValid && (
            <p role='alert' className='mt-2 text-xs text-danger'>
              Enter a valid hex color, such as #A1B2C3.
            </p>
          )}
        </div>

        <p className='text-xs text-muted'>
          Your accent color is saved on this device.
        </p>
      </div>
    </SettingsSection>
  );
};

export default Preferences;
