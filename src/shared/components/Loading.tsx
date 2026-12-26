import { LoaderCircle } from 'lucide-react';

type LoadingProps = {
  message?: string;
  fullScreen?: boolean;
};

const Loading = ({
  message = 'Loading...',
  fullScreen = true,
}: LoadingProps) => {
  return (
    <main
      role='status'
      aria-live='polite'
      className={`flex items-center justify-center bg-background px-4 ${
        fullScreen ? 'min-h-screen' : 'min-h-64'
      }`}
    >
      <div className='flex flex-col items-center gap-4'>
        <div className='flex size-14 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary'>
          <LoaderCircle
            size={28}
            className='animate-spin'
            aria-hidden='true'
          />
        </div>
        <p className='text-sm font-medium text-muted'>{message}</p>
      </div>
    </main>
  );
};

export default Loading;