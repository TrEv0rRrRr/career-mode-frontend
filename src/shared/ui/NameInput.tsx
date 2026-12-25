import { Search } from 'lucide-react';
import type { FieldValues, UseFormRegister } from 'react-hook-form';

interface NameInputProps<T extends FieldValues> {
  placeholderEntity: string;
  register: UseFormRegister<T>;
}

const NameInput = <T extends FieldValues>({
  register,
  placeholderEntity,
}: NameInputProps<T>) => {
  const finalPlaceholderEntity = `${placeholderEntity.replace('s', '').toLowerCase()}`;

  return (
    <div className='relative'>
      <Search
        size={17}
        className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted'
      />

      <input
        {...register('name' as import('react-hook-form').Path<T>)}
        type='text'
        placeholder={`Search by ${finalPlaceholderEntity} name...`}
        className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
      />
    </div>
  );
};

export default NameInput;
