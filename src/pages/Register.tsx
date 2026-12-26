/* eslint-disable @typescript-eslint/no-unused-vars */
import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import {
  registerSchema,
  type RegisterFormData,
} from '@/schemas/auth.schema.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';

const Register = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);

  const { register: registerUser } = useAuthContext();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit: SubmitHandler<RegisterFormData> = async ({
    email,
    password,
    confirmPassword,
  }) => {
    const finalData: RegisterLoginDto = { email, password };

    await registerUser(finalData);

    reset();
  };

  return (
    <div className='flex min-h-screen items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-9'>
        <div className='mb-8 flex flex-col items-center gap-2 text-center'>
          <div className='mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary'>
            <Lock size={24} />
          </div>

          <h1 className='text-3xl font-bold tracking-tight text-foreground'>
            Welcome to CareerHub App!
          </h1>

          <p className='text-sm text-muted'>
            Create your account and start your first career!
          </p>
        </div>

        <form className='flex flex-col gap-5' onSubmit={handleSubmit(onSubmit)}>
          <div className='flex flex-col gap-2'>
            <label
              htmlFor='email'
              className='text-sm font-medium text-foreground'
            >
              Email
            </label>

            <div className='relative'>
              <Mail
                size={18}
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
              />
              <input
                id='email'
                {...register('email')}
                type='email'
                autoComplete='email'
                placeholder='email@gmail.com'
                className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
              />
            </div>

            {errors.email && (
              <p className='text-xs text-red-500'>{errors.email.message}</p>
            )}
          </div>

          <div className='flex flex-col gap-2'>
            <label
              htmlFor='password'
              className='text-sm font-medium text-foreground'
            >
              Password
            </label>

            <div className='relative'>
              <Lock
                size={18}
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
              />
              <input
                id='password'
                {...register('password')}
                type={isPasswordVisible ? 'text' : 'password'}
                autoComplete='new-password'
                placeholder='Enter your password'
                className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-12 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
              />

              <button
                type='button'
                onClick={() => setIsPasswordVisible((prev) => !prev)}
                aria-label={
                  isPasswordVisible ? 'Hide password' : 'Show password'
                }
                className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:text-foreground'
              >
                {isPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            {errors.password && (
              <p className='text-xs text-red-500'>{errors.password.message}</p>
            )}
          </div>

          <div className='flex flex-col gap-2'>
            <label
              htmlFor='confirmPassword'
              className='text-sm font-medium text-foreground'
            >
              Confirm password
            </label>

            <div className='relative'>
              <Lock
                size={18}
                className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
              />
              <input
                id='confirmPassword'
                {...register('confirmPassword')}
                type={isConfirmPasswordVisible ? 'text' : 'password'}
                autoComplete='new-password'
                placeholder='Confirm your password'
                className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-12 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
              />

              <button
                type='button'
                onClick={() => setIsConfirmPasswordVisible((prev) => !prev)}
                aria-label={
                  isConfirmPasswordVisible ? 'Hide password' : 'Show password'
                }
                className='absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:text-foreground'
              >
                {isConfirmPasswordVisible ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className='text-xs text-red-500'>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type='submit'
            disabled={isSubmitting}
            className='mt-2 flex h-12 cursor-pointer items-center justify-center rounded-xl bg-primary font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'
          >
            {isSubmitting ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <div className='mt-7 border-t border-border pt-5 text-center text-sm text-muted'>
          Already have an account?{' '}
          <Link
            to='/login'
            className='font-semibold text-primary hover:underline'
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
