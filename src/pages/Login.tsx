import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import EmailInput from '@/shared/ui/inputs/EmailInput.tsx';
import PasswordInput from '@/shared/ui/inputs/PasswordInput.tsx';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';

const Login = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const { login, isLoading } = useAuthContext();
  const navigate = useNavigate();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const handleClick = () => setIsPasswordVisible(!isPasswordVisible);

  const onSubmit: SubmitHandler<LoginFormData> = async ({
    email,
    password,
  }) => {
    const data: RegisterLoginDto = { email, password };

    setLoginError(null);
    try {
      await login(data);
      reset();
      navigate('/', { replace: true });
    } catch (error) {
      setLoginError(
        error instanceof Error
          ? error.message
          : 'Unable to log in. Please check your credentials and try again.',
      );
    }
  };

  return (
    <div className='flex min-h-screen items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-9'>
        <div className='mb-8 flex flex-col items-center gap-2 text-center'>
          <div className='mb-2 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary'>
            <Lock size={24} />
          </div>

          <h1 className='text-3xl font-bold tracking-tight text-foreground'>
            Welcome back!
          </h1>

          <p className='text-sm text-muted'>Log in to continue your career.</p>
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
            <div className='flex items-center justify-between'>
              <label
                htmlFor='password'
                className='text-sm font-medium text-foreground'
              >
                Password
              </label>

              <Link
                to='/forgot-password'
                className='text-xs font-medium text-primary hover:underline'
              >
                Forgot password?
              </Link>
            </div>

            <PasswordInput
              id='password'
              register={register}
              handleClick={handleClick}
              isPasswordVisible={isPasswordVisible}
              autoComplete='current-password'
              placeholder='Enter your password'
            />

            {errors.password && (
              <p className='text-xs text-red-500'>{errors.password.message}</p>
            )}
          </div>

          {loginError && (
            <p role='alert' className='text-sm text-red-500'>
              {loginError}
            </p>
          )}

          <button
            type='submit'
            disabled={isLoading}
            className='mt-2 flex h-12 cursor-pointer items-center justify-center rounded-xl bg-primary font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]'
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className='mt-7 border-t border-border pt-5 text-center text-sm text-muted'>
          Don't have an account?{' '}
          <Link
            to='/register'
            className='font-semibold text-primary hover:underline'
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
