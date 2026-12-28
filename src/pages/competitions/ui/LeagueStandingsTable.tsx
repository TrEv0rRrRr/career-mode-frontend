import type { ParticipantTeam } from '@/types/participant-team.ts';
import { Link } from 'react-router';

export interface LeagueStandingRow extends ParticipantTeam {
  id: number;
  name: string;
  imageUrl?: string;
  href?: string;
}

interface LeagueStandingsTableProps {
  rows: LeagueStandingRow[];
}

const LeagueStandingsTable = ({ rows }: LeagueStandingsTableProps) => (
  <div className='overflow-x-auto'>
    <table className='w-full min-w-155 border-collapse text-left text-sm'>
      <thead>
        <tr className='border-b border-border text-xs uppercase tracking-wide text-muted'>
          <th className='px-3 py-3 text-center font-semibold'>#</th>
          <th className='px-3 py-3 font-semibold'>Team</th>
          <th className='px-3 py-3 text-center font-semibold'>P</th>
          <th className='px-3 py-3 text-center font-semibold'>W</th>
          <th className='px-3 py-3 text-center font-semibold'>D</th>
          <th className='px-3 py-3 text-center font-semibold'>L</th>
          <th className='px-3 py-3 text-center font-semibold'>GD</th>
          <th className='px-3 py-3 text-center font-semibold'>Pts</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const teamContent = (
            <div className='flex min-w-0 items-center gap-3'>
              {row.imageUrl ? (
                <img
                  src={row.imageUrl}
                  alt=''
                  className='size-8 shrink-0 rounded-md bg-white object-contain p-1'
                />
              ) : (
                <div
                  className='size-8 shrink-0 rounded-md bg-primary/10'
                  aria-hidden='true'
                />
              )}
              <span className='truncate font-medium text-foreground group-hover:text-primary'>
                {row.name}
              </span>
            </div>
          );

          return (
            <tr
              key={row.id}
              className='border-b border-border last:border-0 hover:bg-elevated/60'
            >
              <td className='px-3 py-3 text-center font-mono font-semibold text-muted'>
                {row.position ?? '—'}
              </td>
              <td className='px-3 py-3'>
                {row.href ? (
                  <Link to={row.href} className='group'>
                    {teamContent}
                  </Link>
                ) : (
                  teamContent
                )}
              </td>
              <td className='px-3 py-3 text-center text-muted'>{row.played}</td>
              <td className='px-3 py-3 text-center text-muted'>{row.wins}</td>
              <td className='px-3 py-3 text-center text-muted'>{row.draws}</td>
              <td className='px-3 py-3 text-center text-muted'>{row.losses}</td>
              <td className='px-3 py-3 text-center text-muted'>{row.gd}</td>
              <td className='px-3 py-3 text-center font-bold text-foreground'>
                {row.points ?? '—'}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);

export default LeagueStandingsTable;
