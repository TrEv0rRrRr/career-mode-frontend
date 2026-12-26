import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Mail, MailCheck } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';
import { z } from 'zod';

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, 'Email is required')
    .email('Enter a valid email address'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
  const [isEmailSent, setIsEmailSent] = useState(false);
  const { forgotPassword } = useAuthContext();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const onSubmit: SubmitHandler<ForgotPasswordForm> = async ({ email }) => {
    await forgotPassword(email);
    setIsEmailSent(true);
  };

  return (
    <div className='flex min-h-screen items-center justify-center px-4 py-10'>
      <div className='w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-9'>
        <div className='mb-8 flex flex-col items-center gap-3 text-center'>
          <div className='flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary'>
            <Mail size={27} />
          </div>

          <div className='flex flex-col gap-2'>
            <h1 className='text-3xl font-bold tracking-tight text-foreground'>
              Forgot your password?
            </h1>

            <p className='text-sm leading-relaxed text-muted'>
              Don't worry! Enter your email address and we'll send you a link to
              reset your password.
            </p>
          </div>
        </div>

        {isEmailSent ? (
          <div className='flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-4'>
            <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
              <MailCheck size={19} />
            </div>

            <div className='flex flex-col gap-1'>
              <p className='text-sm font-semibold text-foreground'>
                Check your inbox
              </p>
              <p className='text-sm leading-relaxed text-muted'>
                If an account exists with this email, you'll receive a recovery
                link shortly.
              </p>
            </div>

            <button
              type='button'
              onClick={() => setIsEmailSent(false)}
              className='mt-4 w-full text-sm font-medium text-primary transition-colors hover:underline cursor-pointer'
            >
              Try another email address
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className='flex flex-col gap-5'
          >
            <div className='flex flex-col gap-2'>
              <label
                htmlFor='email'
                className='text-sm font-medium text-foreground'
              >
                Email address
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

            <button
              type='submit'
              disabled={isSubmitting}
              className='flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {isSubmitting ? 'Sending email...' : 'Send recovery email'}
              {!isSubmitting && <ArrowRight size={18} />}
            </button>
          </form>
        )}

        <div className='mt-7 border-t border-border pt-5 text-center'>
          <Link
            to='/login'
            className='inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-primary'
          >
            <ArrowLeft size={16} />
            Back to login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
