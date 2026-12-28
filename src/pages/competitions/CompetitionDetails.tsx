import { getCompetitionFormatLabel } from '@/helpers/getCompetitionFormatLabel.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { CalendarDays, ChevronRight, Trophy } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router';

const CompetitionDetails = () => {
  const { competitionId } = useParams();
  const id = Number(competitionId);
  const hasValidId = Number.isInteger(id) && id > 0;
  const { careerId } = useCareerContext();

  const {
    data: competitions,
    isLoading: isCompetitionsLoading,
    isError: isCompetitionsError,
  } = useCompetitions();
  const {
    data: seasons,
    isLoading: isSeasonsLoading,
    isError: isSeasonsError,
  } = useSeasons(careerId);
  const competition = competitions?.find((item) => item.id === id);
  const { country, countryImg } = useCountries(competition?.countryId);
  const { data: competitionImages } = useImages(ImageEntityType.COMPETITIONS);
  const competitionImage = competitionImages?.find(
    (image) => image.entityId === id,
  );

  const editions = useMemo(
    () =>
      (seasons ?? [])
        .flatMap((season) =>
          season.competitionEditions
            .filter((edition) => edition.competition.id === id)
            .map((edition) => ({
              id: edition.id,
              seasonCode: season.code,
              winner: edition.winnerTeam,
            })),
        )
        .sort((first, second) =>
          second.seasonCode.localeCompare(first.seasonCode, undefined, {
            numeric: true,
          }),
        ),
    [id, seasons],
  );

  const isLoading = isCompetitionsLoading;

  return (
    <EntityDetailsPage entityId={id}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid competition ID.
        </p>
      )}

      {isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading competition...
        </div>
      )}

      {!isLoading && (isCompetitionsError || (hasValidId && !competition)) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this competition. Please try again.
        </p>
      )}

      {competition && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/15 via-card to-card p-6 text-center sm:flex-row sm:p-8 sm:text-left'>
              <div className='flex size-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-4 shadow-sm sm:size-40'>
                <img
                  src={competitionImage?.url ?? competitionPlaceholder}
                  alt={`${competition.name} logo`}
                  className='size-full object-contain'
                />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                  {competition.type.replaceAll('_', ' ')}
                </p>
                <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {competition.name}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  {competition.countryId ? (
                    <CountryImg
                      countryImg={countryImg || undefined}
                      countryName={country || undefined}
                      size='lg'
                    />
                  ) : (
                    competition.confederation && (
                      <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                        {competition.confederation}
                      </span>
                    )
                  )}
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {getCompetitionFormatLabel(competition.format)}
                  </span>
                </div>
              </div>
            </header>
          </main>

          <section aria-labelledby='competition-editions-heading'>
            <div className='mb-4 flex items-end justify-between gap-4'>
              <div>
                <p className='text-sm font-medium text-primary'>
                  Competition history
                </p>
                <h2
                  id='competition-editions-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Season editions
                </h2>
              </div>
              {!isSeasonsLoading && !isSeasonsError && (
                <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                  {editions.length}{' '}
                  {editions.length === 1 ? 'edition' : 'editions'}
                </span>
              )}
            </div>

            {isSeasonsLoading && (
              <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                Loading season editions...
              </p>
            )}

            {isSeasonsError && (
              <p
                role='alert'
                className='rounded-xl border border-danger/20 bg-danger/5 px-4 py-6 text-center text-sm text-danger'
              >
                Unable to load season editions.
              </p>
            )}

            {!isSeasonsLoading && !isSeasonsError && editions.length === 0 && (
              <div className='rounded-xl border border-border bg-surface px-4 py-8 text-center'>
                <Trophy
                  size={25}
                  className='mx-auto mb-2 text-muted'
                  aria-hidden='true'
                />
                <p className='text-sm text-muted'>
                  No editions are available in this career yet.
                </p>
              </div>
            )}

            {!isSeasonsLoading && !isSeasonsError && editions.length > 0 && (
              <ul className='divide-y divide-border rounded-xl border border-border bg-surface'>
                {editions.map((edition) => (
                  <li key={edition.id}>
                    <Link
                      to={`/competitions/${id}/editions/${edition.id}`}
                      className='group flex items-center gap-4 p-4 transition-colors hover:bg-elevated sm:px-5'
                    >
                      <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                        <CalendarDays size={19} aria-hidden='true' />
                      </div>
                      <div className='min-w-0 flex-1'>
                        <p className='font-semibold text-foreground'>
                          Season {edition.seasonCode}
                        </p>
                        {edition.winner && (
                          <p className='mt-1 flex items-center gap-1.5 truncate text-xs text-muted'>
                            <Trophy
                              size={13}
                              className='shrink-0 text-warning'
                              aria-hidden='true'
                            />
                            Winner: {edition.winner.name}
                          </p>
                        )}
                      </div>
                      <span className='text-xs font-medium text-primary'>
                        View edition
                      </span>
                      <ChevronRight
                        size={18}
                        className='shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground'
                        aria-hidden='true'
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default CompetitionDetails;
