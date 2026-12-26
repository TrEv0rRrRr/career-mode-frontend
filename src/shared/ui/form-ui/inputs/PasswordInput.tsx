import { Eye, EyeOff, Lock } from 'lucide-react';
import type { FieldValues, UseFormRegister } from 'react-hook-form';

interface PasswordInputProps<T extends FieldValues> {
  id: string;
  register: UseFormRegister<T>;
  isPasswordVisible: boolean;
  handleClick: () => void;
  placeholder?: string;
  autoComplete?: string;
}

const PasswordInput = <T extends FieldValues>({
  id,
  register,
  isPasswordVisible,
  handleClick,
  placeholder,
  autoComplete,
}: PasswordInputProps<T>) => {
  return (
    <>
      <div className='relative'>
        <Lock
          size={18}
          className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
        />
        <input
          id={id}
          {...register(`${id}` as import('react-hook-form').Path<T>)}
          type={isPasswordVisible ? 'text' : 'password'}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-12 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
        />

        <button
          type='button'
          onClick={handleClick}
          aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
          className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:text-foreground'
        >
          {isPasswordVisible ? (
            <EyeOff size={20} className='cursor-pointer' />
          ) : (
            <Eye size={20} className='cursor-pointer' />
          )}
        </button>
      </div>
    </>
  );
};

export default PasswordInput;
