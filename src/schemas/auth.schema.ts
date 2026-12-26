import z from 'zod';

const emailValidatorObject = z
  .string()
  .min(1, 'Email is required')
  .email('Enter a valid email address');

const strongPasswordValidatorObject = z
  .string()
  .min(1, 'Password is required')
  .min(8, 'Password must contain at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number')
  .regex(
    /[^A-Za-z0-9]/,
    'Password must contain at least one special character',
  );

const simplePasswordValidatorObject = (
  errorMsg: string = 'Password is required',
) => z.string().min(1, errorMsg);

export const loginSchema = z.object({
  email: emailValidatorObject,

  password: simplePasswordValidatorObject(),
});

export const registerSchema = z
  .object({
    email: emailValidatorObject,

    password: strongPasswordValidatorObject,

    confirmPassword: simplePasswordValidatorObject(
      'Please confirm your password',
    ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const changePasswordSchema = z.object({
  currentPassword: simplePasswordValidatorObject(),
  newPassword: strongPasswordValidatorObject,
});

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
