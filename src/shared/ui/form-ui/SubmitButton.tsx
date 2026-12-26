interface SubmitButtonProps {
  isLoading: boolean;
  loadingMsg: string;
  defaultMsg: string;
  className?: string;
}

const SubmitButton = ({
  isLoading,
  loadingMsg,
  defaultMsg,
  className = '',
}: SubmitButtonProps) => {
  return (
    <button
      type='submit'
      disabled={isLoading}
      className={`mt-2 flex h-12 cursor-pointer items-center justify-center rounded-xl bg-primary font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {isLoading ? loadingMsg : defaultMsg}
    </button>
  );
};

export default SubmitButton;
