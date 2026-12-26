import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import { loginSchema, type LoginFormData } from '@/schemas/auth.schema.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, LetterA } from 'lucide-react';
import { useForm } from 'react-hook-form';

const Login = () => {
  const { login } = useAuthContext();

  const { register, watch, reset } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const email = watch('email');

  const password = watch('password');

  return (
    <div>
      <div className='relative'>
        <LetterA
          size={17}
          className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted'
        />

        <input
          {...register('email')}
          type='text'
          placeholder='email@gmail.com'
          className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
        />
      </div>
      <div className='relative'>
        <input
          {...register('password')}
          type='pass'
          className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
        />

        <Eye />
      </div>
    </div>
  );
};

export default Login;
