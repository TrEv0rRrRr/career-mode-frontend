import { Link } from 'react-router';

interface TransferClubPanelProps {
  clubId: number | null | undefined;
  clubName: string | null | undefined;
  imageUrl: string | undefined;
  fallbackName: string;
  isFromClub: boolean;
}

const TransferClubPanel = ({
  clubId,
  clubName,
  imageUrl,
  fallbackName,
  isFromClub,
}: TransferClubPanelProps) => {
  const content = (
    <>
      <div
        className={`flex size-16 items-center justify-center overflow-hidden sm:size-20 ${
          isFromClub ? 'rounded-full' : ''
        } ${clubName ? '' : 'border border-border bg-white p-2'}`}
      >
        {imageUrl ? (
          <img src={imageUrl} alt='' className='size-full object-contain' />
        ) : (
          <span className='text-center text-[10px] font-semibold text-muted'>
            {clubName ?? fallbackName}
          </span>
        )}
      </div>
      <span className='max-w-full truncate text-xs font-medium text-foreground group-hover:text-primary'>
        {clubName ?? fallbackName}
      </span>
    </>
  );
  const className =
    'group flex min-w-0 flex-1 flex-col items-center gap-2 text-center';

  return clubId != null ? (
    <Link to={`/clubs/${clubId}`} className={className}>
      {content}
    </Link>
  ) : (
    <div className={className}>{content}</div>
  );
};

export default TransferClubPanel;
