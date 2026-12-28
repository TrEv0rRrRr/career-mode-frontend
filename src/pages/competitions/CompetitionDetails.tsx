import type {
  ParticipantClub,
  ParticipantNationalTeam,
} from '@/entities/competitions/competition-edition.ts';
import { getCompetitionFormatLabel } from '@/helpers/getCompetitionFormatLabel.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCompetitionEditionDetail } from '@/hooks/entities/competition-edition/useCompetitionEditionDetail.ts';
import { useCompetitionEditions } from '@/hooks/entities/competition-edition/useCompetitionEditions.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { MapPin, Trophy, Users } from 'lucide-react';
import { useParams } from 'react-router';
import ParticipantRow from './ui/ParticipantRow.tsx';

const CompetitionDetails = () => {
  const { competitionId } = useParams();

  const id = Number(competitionId);

  const hasValidId = Number.isInteger(id) && id > 0;

  const { careerId } = useCareerContext();

  const {
    data: currentEditions,
    isLoading: isEditionsLoading,
    isError: isEditionsError,
  } = useCompetitionEditions(careerId);

  const editionId = currentEditions?.find(
    (edition) => edition.competition.id === id,
  )?.id;

  const {
    editionDetail,
    isLoading: isEditionDetailLoading,
    isError: isEditionDetailError,
  } = useCompetitionEditionDetail(editionId, careerId);

  const { countriesQuery, country, countryImg } = useCountries(
    editionDetail?.competition.countryId,
  );
  const { data: competitionImages } = useImages(ImageEntityType.COMPETITIONS);

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );

  const competition = editionDetail?.competition;

  const competitionImage = competition
    ? getEntityImage(competitionImages, competition.id)
    : undefined;

  const countryDetails = countriesQuery.data?.find(
    (item) => item.id === competition?.countryId,
  );

  const isLoading = isEditionsLoading || isEditionDetailLoading;

  const hasError = isEditionsError || (!editionDetail && isEditionDetailError);

  const getClubImage = (participant: ParticipantClub) =>
    getEntityImage(clubImages, participant.club.id)?.url;

  const getNationalTeamImage = (participant: ParticipantNationalTeam) =>
    getEntityImage(nationalTeamImages, participant.nationalTeam.id)?.url;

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

      {!isLoading && hasError && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this competition edition. Please try again.
        </p>
      )}

      {!isLoading && !hasError && !editionDetail && hasValidId && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center'>
          <Trophy
            size={30}
            className='mx-auto mb-3 text-muted'
            aria-hidden='true'
          />
          <h1 className='font-semibold text-foreground'>No current edition</h1>
          <p className='mt-1 text-sm text-muted'>
            This competition is not part of the selected career’s current
            season.
          </p>
        </div>
      )}

      {editionDetail && competition && (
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
                {competition.type.replaceAll('_', ' ')} · Season{' '}
                {editionDetail.season}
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

          <section
            aria-label='Competition information'
            className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6'
          >
            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Users size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Participants
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {'participantNationalTeams' in editionDetail
                    ? editionDetail.participantNationalTeams.length
                    : editionDetail.participantClubs.length}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <MapPin size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Final stadium
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {editionDetail.finalStadium?.name ?? 'Not announced'}
                </p>
              </div>
            </article>

            {countryDetails?.confederation && (
              <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
                <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                  <Trophy size={19} aria-hidden='true' />
                </div>
                <div className='min-w-0'>
                  <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                    Confederation
                  </h2>
                  <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                    {countryDetails.confederation}
                  </p>
                </div>
              </article>
            )}
          </section>

          {'participantNationalTeams' in editionDetail ? (
            <section className='border-t border-border'>
              <div className='flex items-center justify-between px-5 py-4'>
                <h2 className='text-lg font-semibold text-foreground'>
                  Participating national teams
                </h2>
                {editionDetail.winnerNationalTeam && (
                  <span className='flex items-center gap-1.5 text-xs font-semibold text-warning'>
                    <Trophy size={15} aria-hidden='true' />
                    {editionDetail.winnerNationalTeam.name}
                  </span>
                )}
              </div>
              <ul className='max-h-120 divide-y divide-border overflow-y-auto'>
                {editionDetail.participantNationalTeams.map((participant) => (
                  <ParticipantRow
                    key={participant.nationalTeam.id}
                    name={participant.nationalTeam.name}
                    imageUrl={getNationalTeamImage(participant)}
                    position={participant.position}
                    points={participant.points}
                    competitionPlaceholder={competitionPlaceholder}
                  />
                ))}
              </ul>
            </section>
          ) : (
            <section className='border-t border-border'>
              <div className='flex items-center justify-between px-5 py-4'>
                <h2 className='text-lg font-semibold text-foreground'>
                  Participating clubs
                </h2>
                {editionDetail.winnerClub && (
                  <span className='flex items-center gap-1.5 text-xs font-semibold text-warning'>
                    <Trophy size={15} aria-hidden='true' />
                    {editionDetail.winnerClub.name}
                  </span>
                )}
              </div>
              <ul className='max-h-120 divide-y divide-border overflow-y-auto'>
                {editionDetail.participantClubs.map((participant) => (
                  <ParticipantRow
                    key={participant.club.id}
                    name={participant.club.name}
                    imageUrl={getClubImage(participant)}
                    position={participant.position}
                    points={participant.points}
                    competitionPlaceholder={competitionPlaceholder}
                  />
                ))}
              </ul>
            </section>
          )}
        </main>
      )}
    </EntityDetailsPage>
  );
};

export default CompetitionDetails;
