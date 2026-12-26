/* eslint-disable @typescript-eslint/no-unused-vars */
import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import {
  registerSchema,
  type RegisterFormData,
} from '@/schemas/auth.schema.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import EmailInput from '@/shared/ui/inputs/EmailInput.tsx';
import PasswordInput from '@/shared/ui/inputs/PasswordInput.tsx';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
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

            <EmailInput register={register} />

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

            <PasswordInput
              id='password'
              register={register}
              handleClick={() => setIsPasswordVisible((prev) => !prev)}
              isPasswordVisible={isPasswordVisible}
              autoComplete='new-password'
              placeholder='Enter your password'
            />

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

            <PasswordInput
              id='confirmPassword'
              register={register}
              handleClick={() => setIsConfirmPasswordVisible((prev) => !prev)}
              isPasswordVisible={isConfirmPasswordVisible}
              autoComplete='new-password'
              placeholder='Confirm your password'
            />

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
