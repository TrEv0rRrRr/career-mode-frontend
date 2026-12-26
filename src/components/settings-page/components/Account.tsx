import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import { useChangePassword } from '@/hooks/entities/user/useChangePassword.ts';
import {
  changePasswordSchema,
  type ChangePasswordFormData,
} from '@/schemas/auth.schema.ts';
import type { ChangePasswordDto } from '@/services/dto/user/change-password.dto.ts';
import PasswordInput from '@/shared/ui/form-ui/inputs/PasswordInput';
import SubmitButton from '@/shared/ui/form-ui/SubmitButton.tsx';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ChevronDown,
  KeyRound,
  LogOut,
  Mail,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';

const Account = () => {
  const [isCurrentPasswordVisible, setIsCurrentPasswordVisible] =
    useState<boolean>(false);

  const [isNewPasswordVisible, setIsNewPasswordVisible] =
    useState<boolean>(false);

  const [isExpanded, setIsExpanded] = useState(false);
  const { user, logout } = useAuthContext();

  const {
    mutate: changePassword,
    isPending,
    isError,
    isSuccess,
    error,
  } = useChangePassword();

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ChangePasswordFormData>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
    },
  });

  const onSubmit: SubmitHandler<ChangePasswordFormData> = ({
    currentPassword,
    newPassword,
  }) => {
    const data: ChangePasswordDto = { currentPassword, newPassword };

    changePassword(data, {
      onSuccess: () => reset(),
    });
  };

  return (
    <section>
      <button
        type='button'
        aria-expanded={isExpanded}
        aria-controls='account-content'
        onClick={() => setIsExpanded((expanded) => !expanded)}
        className='flex w-full cursor-pointer items-center gap-4 text-left'
      >
        <div className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
          <UserRound size={23} aria-hidden='true' />
        </div>
        <div className='flex-1'>
          <h2 className='text-xl font-semibold text-foreground'>Account</h2>
          <p className='mt-1 text-sm text-muted'>
            Manage your account details and password.
          </p>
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
        id='account-content'
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? 'mt-5 grid-rows-[1fr]' : 'mt-0 grid-rows-[0fr]'
        }`}
      >
        <div className='min-h-0 overflow-hidden'>
          <div className='space-y-5'>
            <div className='grid gap-5 lg:grid-cols-[0.8fr_1.2fr]'>
              <article className='rounded-2xl border border-border bg-card p-5 sm:p-6'>
                <div className='mb-5 flex items-center gap-3'>
                  <div className='flex size-10 items-center justify-center rounded-lg bg-background text-muted'>
                    <Mail size={19} aria-hidden='true' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-foreground'>
                      Personal information
                    </h3>
                    <p className='mt-0.5 text-xs text-muted'>
                      Your account email address
                    </p>
                  </div>
                </div>

                <div className='rounded-xl border border-border bg-background px-4 py-3'>
                  <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                    Email address
                  </p>
                  <p className='mt-1 break-all text-sm font-medium text-foreground'>
                    {user.email || 'No email available'}
                  </p>
                </div>
              </article>

              <article className='rounded-2xl border border-border bg-card p-5 sm:p-6'>
                <div className='mb-5 flex items-center gap-3'>
                  <div className='flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <ShieldCheck size={19} aria-hidden='true' />
                  </div>
                  <div>
                    <h3 className='font-semibold text-foreground'>Security</h3>
                    <p className='mt-0.5 text-xs text-muted'>
                      Update your password to keep your account secure.
                    </p>
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className='flex flex-col gap-4'
                >
                  <div className='flex flex-col gap-2'>
                    <label
                      htmlFor='currentPassword'
                      className='text-sm font-medium text-foreground'
                    >
                      Current password
                    </label>

                    <PasswordInput
                      id='currentPassword'
                      register={register}
                      handleClick={() =>
                        setIsCurrentPasswordVisible((prev) => !prev)
                      }
                      isPasswordVisible={isCurrentPasswordVisible}
                      autoComplete='current-password'
                      placeholder='Enter your current password'
                    />

                    {errors.currentPassword && (
                      <p className='text-xs text-danger'>
                        {errors.currentPassword.message}
                      </p>
                    )}
                  </div>

                  <div className='flex flex-col gap-2'>
                    <label
                      htmlFor='newPassword'
                      className='text-sm font-medium text-foreground'
                    >
                      New password
                    </label>

                    <PasswordInput
                      id='newPassword'
                      register={register}
                      handleClick={() =>
                        setIsNewPasswordVisible((prev) => !prev)
                      }
                      isPasswordVisible={isNewPasswordVisible}
                      autoComplete='new-password'
                      placeholder='Enter your new password'
                    />

                    {errors.newPassword && (
                      <p className='text-xs text-danger'>
                        {errors.newPassword.message}
                      </p>
                    )}
                  </div>

                  {isSuccess && (
                    <p className='flex items-center gap-2 text-sm text-success'>
                      <CheckCircle2 size={16} aria-hidden='true' />
                      Password changed successfully.
                    </p>
                  )}

                  {isError && (
                    <p role='alert' className='text-sm text-danger'>
                      {error instanceof Error
                        ? error.message
                        : 'Unable to change your password. Please try again.'}
                    </p>
                  )}

                  <div className='flex items-center justify-between gap-4 border-t border-border pt-4'>
                    <p className='hidden items-center gap-2 text-xs text-muted sm:flex'>
                      <KeyRound size={14} aria-hidden='true' />
                      Use a strong, unique password.
                    </p>
                    <SubmitButton
                      isLoading={isPending}
                      loadingMsg='Changing password...'
                      defaultMsg='Change password'
                      className='text-sm px-4'
                    />
                  </div>
                </form>
              </article>
            </div>

            <article className='flex flex-col gap-4 rounded-2xl border border-danger/20 bg-danger/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
              <div className='flex items-start gap-3'>
                <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-danger/10 text-danger'>
                  <LogOut size={19} aria-hidden='true' />
                </div>
                <div>
                  <h3 className='font-semibold text-foreground'>Sign out</h3>
                  <p className='mt-1 text-sm text-muted'>
                    Sign out of your account on this device.
                  </p>
                </div>
              </div>

              <button
                type='button'
                onClick={logout}
                className='flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg border border-danger/30 px-4 text-sm font-semibold text-danger transition-colors hover:bg-danger/10'
              >
                <LogOut size={16} aria-hidden='true' />
                Log out
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Account;
