import clubPlaceholder from '@/images/placeholders/team.png';
import { Link } from 'react-router';

type HomeTeamCardProps = {
  teamType: 'Club' | 'National team';
  teamName: string;
  imageUrl: string | undefined;
  href: string;
};

const HomeTeamCard = ({
  teamType,
  teamName,
  imageUrl,
  href,
}: HomeTeamCardProps) => (
  <Link
    to={href}
    className='group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-elevated sm:p-5'
  >
    <div className='flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-2'>
      <img
        src={imageUrl ?? clubPlaceholder}
        alt={`${teamName} logo`}
        className='size-full object-contain'
      />
    </div>
    <div className='min-w-0 flex-1'>
      <p className='text-xs font-medium uppercase tracking-wide text-muted'>
        {teamType}
      </p>
      <p className='mt-1 truncate font-semibold text-foreground group-hover:text-primary'>
        {teamName}
      </p>
    </div>
    <span className='text-sm font-medium text-primary'>
      View {teamType.toLowerCase()}
    </span>
  </Link>
);

export default HomeTeamCard;
