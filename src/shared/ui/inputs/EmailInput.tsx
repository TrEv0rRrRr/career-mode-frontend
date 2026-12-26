import { Mail } from 'lucide-react';
import type { FieldValues, UseFormRegister } from 'react-hook-form';

interface EmailInputProps<T extends FieldValues> {
  register: UseFormRegister<T>;
}

const EmailInput = <T extends FieldValues>({
  register,
}: EmailInputProps<T>) => {
  return (
    <div className='relative'>
      <Mail
        size={18}
        className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
      />
      <input
        id='email'
        {...register('email' as import('react-hook-form').Path<T>)}
        type='email'
        autoComplete='email'
        placeholder='email@gmail.com'
        className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
      />
    </div>
  );
};

export default EmailInput;
