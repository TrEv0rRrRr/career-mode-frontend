interface ParticipantRowProps {
  name: string;
  imageUrl: string | undefined;
  position: number | null;
  points: number | null;
  competitionPlaceholder: string;
}

const ParticipantRow = ({
  name,
  imageUrl,
  position,
  points,
  competitionPlaceholder,
}: ParticipantRowProps) => (
  <li className='flex items-center gap-3 border-b border-border px-4 py-3 last:border-0'>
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
    <span className='min-w-0 flex-1 truncate text-sm font-medium text-foreground'>
      {name}
    </span>
    {points !== null && (
      <span className='shrink-0 text-xs font-semibold text-muted'>
        {points} pts
      </span>
    )}
  </li>
);

export default ParticipantRow;
