import { AlertTriangle, ArrowLeft, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router';

type ErrorPageProps = {
  statusCode?: number;
  title?: string;
  description?: string;
};

const ErrorPage = ({
  statusCode = 500,
  title = 'Something went wrong',
  description = 'We could not load this page. Please try again or go back.',
}: ErrorPageProps) => {
  const navigate = useNavigate();

  return (
    <main className='flex min-h-screen items-center justify-center bg-background px-4 py-10'>
      <section className='w-full max-w-lg rounded-2xl border border-border bg-card p-8 text-center shadow-xl sm:p-10'>
        <div className='mx-auto mb-6 flex size-16 items-center justify-center rounded-2xl bg-red-500/10 text-red-500'>
          <AlertTriangle size={32} aria-hidden='true' />
        </div>

        <p className='mb-2 text-sm font-semibold uppercase tracking-widest text-red-500'>
          Error {statusCode}
        </p>
        <h1 className='text-3xl font-bold tracking-tight text-foreground'>
          {title}
        </h1>
        <p className='mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted'>
          {description}
        </p>

        <div className='mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-5 font-semibold text-foreground transition-colors hover:bg-background'
          >
            <ArrowLeft size={18} aria-hidden='true' />
            Go back
          </button>

          <button
            type='button'
            onClick={() => window.location.reload()}
            className='flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98]'
          >
            <RefreshCw size={18} aria-hidden='true' />
            Try again
          </button>
        </div>
      </section>
    </main>
  );
};

export default ErrorPage;
