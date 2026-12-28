import { Link } from 'react-router';

interface ParticipantRowProps {
  name: string;
  imageUrl: string | undefined;
  href?: string;
  position: number | null;
  points: number | null;
  competitionPlaceholder: string;
}

const ParticipantRow = ({
  name,
  imageUrl,
  href,
  position,
  points,
  competitionPlaceholder,
}: ParticipantRowProps) => {
  const content = (
    <>
      <span className='w-7 shrink-0 text-center font-mono text-xs font-semibold text-muted'>
        {position ?? '—'}
      </span>
      <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5'>
        <img
          src={imageUrl ?? competitionPlaceholder}
          alt=''
          className='size-full object-contain'
        />
      </div>
      <span className='min-w-0 flex-1 truncate text-sm font-medium text-foreground group-hover:text-primary'>
        {name}
      </span>
      {points !== null && (
        <span className='shrink-0 text-xs font-semibold text-muted'>
          {points} pts
        </span>
      )}
    </>
  );

  return (
    <li className='border-b border-border last:border-0'>
      {href ? (
        <Link
          to={href}
          className='group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-elevated'
        >
          {content}
        </Link>
      ) : (
        <div className='flex items-center gap-3 px-4 py-3'>{content}</div>
      )}
    </li>
  );
};

export default ParticipantRow;
