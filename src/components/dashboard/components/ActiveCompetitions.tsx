import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCompetitionEditions } from '@/hooks/entities/competition-edition/useCompetitionEditions.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import { ImageEntityType } from '@/types/enums.ts';
import { Trophy } from 'lucide-react';
import { Link } from 'react-router';

const ActiveCompetitions = () => {
  const { careerId } = useCareerContext();
  const {
    data: activeEditions,
    isLoading,
    isError,
  } = useCompetitionEditions(careerId);
  const { data: competitionImgs } = useImages(ImageEntityType.COMPETITIONS);

  return (
    <section className='flex flex-col overflow-hidden rounded-xl border border-border bg-surface'>
      <div className='flex items-center justify-between border-b border-border px-5 py-4'>
        <div>
          <h2 className='text-lg font-semibold'>Active competitions</h2>
          <p className='text-sm text-muted'>
            Competitions from the current season
          </p>
        </div>

        <Trophy size={20} className='text-primary' />
      </div>

      {isLoading && (
        <div className='px-5 py-8 text-center text-sm text-muted'>
          Loading competitions...
        </div>
      )}

      {isError && (
        <div className='px-5 py-8 text-center text-sm text-danger'>
          There was an error while loading the active competitions.
        </div>
      )}

      {!isLoading && !isError && (
        <ul className='divide-y divide-border'>
          {activeEditions?.map((edition) => {
            const competitionImg = getEntityImage(
              competitionImgs,
              edition.competition.id,
            );

            return (
              <Link
                to={`/competitions/${edition.competition.id}/editions/${edition.id}`}
              >
                <li
                  key={edition.id}
                  className='flex items-center gap-4 px-5 py-3'
                  title={edition.competition.name}
                >
                  <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1.5'>
                    <img
                      src={competitionImg?.url ?? competitionPlaceholder}
                      alt={`${edition.competition.name} logo`}
                      className='h-full w-full object-contain'
                    />
                  </div>

                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-sm font-medium text-foreground'>
                      {edition.competition.name}
                    </p>

                    <p className='text-xs text-muted'>
                      {edition.competition.format.replaceAll('_', ' ')}
                    </p>
                  </div>
                </li>
              </Link>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default ActiveCompetitions;
