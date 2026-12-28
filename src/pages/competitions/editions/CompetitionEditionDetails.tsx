import type {
  CompetitionEdition,
  NationalTeamCompetitionEdition,
} from '@/entities/competitions/competition-edition.ts';
import { getCompetitionFormatLabel } from '@/helpers/getCompetitionFormatLabel.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCompetitionEditionDetail } from '@/hooks/entities/competition-edition/useCompetitionEditionDetail.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import clubPlaceholder from '@/images/placeholders/club.png';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import {
  CompetitionFormat,
  CompetitionType,
  ImageEntityType,
  MatchType,
} from '@/types/enums.ts';
import { CalendarDays, MapPin, Trophy } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import FixtureMatchCard from '../ui/FixtureMatchCard.tsx';
import type { LeagueStandingRow } from '../ui/LeagueStandingsTable.tsx';
import LeagueStandingsTable from '../ui/LeagueStandingsTable.tsx';
import ParticipantRow from '../ui/ParticipantRow.tsx';

interface ParticipantListItem {
  key: string;
  name: string;
  imageUrl?: string;
  href?: string;
  position: number | null;
  points: number | null;
}

const isNationalTeamEdition = (
  edition: CompetitionEdition,
): edition is NationalTeamCompetitionEdition =>
  edition.competition.type === CompetitionType.NATIONAL_TEAMS;

const CompetitionEditionDetails = () => {
  const { competitionId, editionId: editionIdParam } = useParams();
  const competitionIdValue = Number(competitionId);
  const editionIdValue = Number(editionIdParam);
  const hasValidIds =
    Number.isInteger(competitionIdValue) &&
    competitionIdValue > 0 &&
    Number.isInteger(editionIdValue) &&
    editionIdValue > 0;
  const { careerId } = useCareerContext();

  const {
    editionDetail,
    editionFixture,
    isEditionDetailLoading,
    isEditionDetailError,
    isFixtureLoading,
    isFixtureError,
  } = useCompetitionEditionDetail(
    hasValidIds ? editionIdValue : undefined,
    careerId,
  );
  const { data: competitionImages } = useImages(ImageEntityType.COMPETITIONS);

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );

  const { country, countryImg } = useCountries(
    editionDetail?.competition.countryId,
  );

  const fixture = useMemo(
    () =>
      [...(editionFixture ?? [])].sort(
        (first, second) =>
          new Date(first.date).getTime() - new Date(second.date).getTime(),
      ),
    [editionFixture],
  );

  const finalMatch = fixture.find((match) => match.type === MatchType.FINAL);
  const finalStadium =
    editionDetail?.finalStadium?.name != null
      ? editionDetail.finalStadium
      : finalMatch?.stadium;

  const participantRows: ParticipantListItem[] = useMemo(() => {
    if (!editionDetail) return [];

    const participants = isNationalTeamEdition(editionDetail)
      ? (editionDetail.participantNationalTeams ?? [])
      : (editionDetail.participantClubs ?? []);

    if (participants.length > 0) {
      return participants.map((participant) => {
        const isClub = 'club' in participant;
        const team = isClub ? participant.club : participant.nationalTeam;
        const teamType = isClub ? 'club' : 'national-team';

        return {
          key: `${teamType}-${team.id}`,
          name: team.name,
          imageUrl: isClub
            ? getEntityImage(clubImages, team.id)?.url
            : getEntityImage(nationalTeamImages, team.id)?.url,
          href: isClub ? `/clubs/${team.id}` : undefined,
          position: participant.position,
          points: participant.points,
        };
      });
    }

    const teamsFromFixture = new Map<string, ParticipantListItem>();
    for (const match of fixture) {
      const matchTeams = [
        match.homeClub
          ? {
              team: match.homeClub,
              type: 'club',
              imageUrl: getEntityImage(clubImages, match.homeClub.id)?.url,
            }
          : match.homeNationalTeam
            ? {
                team: match.homeNationalTeam,
                type: 'national-team',
                imageUrl: getEntityImage(
                  nationalTeamImages,
                  match.homeNationalTeam.id,
                )?.url,
              }
            : null,
        match.awayClub
          ? {
              team: match.awayClub,
              type: 'club',
              imageUrl: getEntityImage(clubImages, match.awayClub.id)?.url,
            }
          : match.awayNationalTeam
            ? {
                team: match.awayNationalTeam,
                type: 'national-team',
                imageUrl: getEntityImage(
                  nationalTeamImages,
                  match.awayNationalTeam.id,
                )?.url,
              }
            : null,
      ];

      for (const matchTeam of matchTeams) {
        if (!matchTeam) continue;

        const key = `${matchTeam.type}-${matchTeam.team.id}`;
        teamsFromFixture.set(key, {
          key,
          name: matchTeam.team.name,
          imageUrl: matchTeam.imageUrl,
          href:
            matchTeam.type === 'club'
              ? `/clubs/${matchTeam.team.id}`
              : undefined,
          position: null,
          points: null,
        });
      }
    }

    return [...teamsFromFixture.values()].sort((first, second) =>
      first.name.localeCompare(second.name),
    );
  }, [clubImages, editionDetail, fixture, nationalTeamImages]);

  const winner = !editionDetail
    ? undefined
    : isNationalTeamEdition(editionDetail)
      ? editionDetail.winnerNationalTeam
      : editionDetail.winnerClub;

  const isLeague =
    editionDetail?.competition.format === CompetitionFormat.LEAGUE;

  const standings: LeagueStandingRow[] = useMemo(() => {
    if (!editionDetail || !isLeague) return [];

    const standingParticipants = isNationalTeamEdition(editionDetail)
      ? (editionDetail.participantNationalTeams ?? [])
      : (editionDetail.participantClubs ?? []);

    return standingParticipants
      .map((participant) => ({
        ...participant,
        id:
          'club' in participant
            ? participant.club.id
            : participant.nationalTeam.id,
        name:
          'club' in participant
            ? participant.club.name
            : participant.nationalTeam.name,
        href:
          'club' in participant
            ? `/clubs/${participant.club.id}`
            : undefined,
        imageUrl:
          'club' in participant
            ? getEntityImage(clubImages, participant.club.id)?.url
            : getEntityImage(nationalTeamImages, participant.nationalTeam.id)
                ?.url,
      }))
      .sort(
        (first, second) =>
          (first.position ?? Number.MAX_SAFE_INTEGER) -
            (second.position ?? Number.MAX_SAFE_INTEGER) ||
          (second.points ?? Number.NEGATIVE_INFINITY) -
            (first.points ?? Number.NEGATIVE_INFINITY),
      );
  }, [clubImages, editionDetail, isLeague, nationalTeamImages]);

  return (
    <EntityDetailsPage entityId={hasValidIds ? editionIdValue : 0}>
      {!hasValidIds && (
        <p role='alert' className='text-sm text-danger'>
          Invalid competition edition ID.
        </p>
      )}

      {hasValidIds && isEditionDetailLoading && !editionDetail && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading competition edition...
        </div>
      )}

      {hasValidIds && isEditionDetailError && !editionDetail && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this competition edition.
        </p>
      )}

      {editionDetail && (
        <>
          <header className='overflow-hidden rounded-2xl border border-border bg-linear-to-br from-primary/15 via-card to-card p-6 sm:p-8'>
            <div className='flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left'>
              <div className='flex size-24 shrink-0 items-center justify-center rounded-xl border border-border bg-background/80 p-3'>
                <img
                  src={
                    getEntityImage(
                      competitionImages,
                      editionDetail.competition.id,
                    )?.url ?? competitionPlaceholder
                  }
                  alt=''
                  className='size-full object-contain'
                />
              </div>
              <div className='min-w-0 flex-1'>
                <Link
                  to={`/competitions/${editionDetail.competition.id}`}
                  className='text-sm font-medium text-primary hover:underline'
                >
                  {editionDetail.competition.name}
                </Link>
                <h1 className='mt-1 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  Season {editionDetail.season.code}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start'>
                  {editionDetail.competition.countryId ? (
                    <CountryImg
                      countryImg={countryImg || undefined}
                      countryName={country || undefined}
                      size='md'
                    />
                  ) : (
                    editionDetail.competition.confederation && (
                      <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted'>
                        {editionDetail.competition.confederation}
                      </span>
                    )
                  )}
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-medium text-muted'>
                    {getCompetitionFormatLabel(
                      editionDetail.competition.format,
                    )}
                  </span>
                </div>
              </div>
              {winner && (
                <div className='rounded-xl border border-warning/20 bg-warning/5 px-4 py-3 text-left'>
                  <div className='flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-warning'>
                    <Trophy size={15} aria-hidden='true' />
                    Champion
                  </div>
                  <p className='mt-1 font-semibold text-foreground'>
                    {winner.name}
                  </p>
                </div>
              )}
            </div>

            {finalStadium?.name && (
              <div className='mt-5 border-t border-border/70 pt-4'>
                {finalStadium.id ? (
                  <Link
                    to={`/stadiums/${finalStadium.id}`}
                    className='group flex items-center gap-3 rounded-xl border border-border bg-background/70 p-3 transition-colors hover:border-primary/40 hover:bg-elevated'
                  >
                    <span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                      <MapPin size={18} aria-hidden='true' />
                    </span>
                    <span className='min-w-0 flex-1'>
                      <span className='block text-[10px] font-semibold uppercase tracking-wide text-muted'>
                        Final venue
                      </span>
                      <span className='mt-0.5 block truncate text-sm font-semibold text-foreground group-hover:text-primary'>
                        {finalStadium.name}
                      </span>
                    </span>
                    <span className='shrink-0 text-xs font-medium text-primary'>
                      View stadium
                    </span>
                  </Link>
                ) : (
                  <p className='flex items-center gap-3 rounded-xl border border-border bg-background/70 p-3 text-sm font-semibold text-foreground'>
                    <MapPin
                      size={18}
                      className='shrink-0 text-primary'
                      aria-hidden='true'
                    />
                    Final venue: {finalStadium.name}
                  </p>
                )}
              </div>
            )}
          </header>

          {isLeague && (
            <section aria-labelledby='standings-heading'>
              <div className='mb-3'>
                <p className='text-sm font-medium text-primary'>League table</p>
                <h2
                  id='standings-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Standings
                </h2>
              </div>
              <div className='overflow-hidden rounded-xl border border-border bg-surface'>
                {standings.length > 0 ? (
                  <LeagueStandingsTable rows={standings} />
                ) : (
                  <p className='px-4 py-8 text-center text-sm text-muted'>
                    Standings are not available for this edition.
                  </p>
                )}
              </div>
            </section>
          )}

          <section aria-labelledby='participants-heading'>
            <div className='mb-3 flex items-end justify-between gap-4'>
              <div>
                <p className='text-sm font-medium text-primary'>The field</p>
                <h2
                  id='participants-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Participants
                </h2>
              </div>
              <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                {participantRows.length}
              </span>
            </div>
            {participantRows.length > 0 ? (
              <ul className='divide-y divide-border rounded-xl border border-border bg-surface'>
                {participantRows.map((participant) => (
                  <ParticipantRow
                    key={participant.key}
                    name={participant.name}
                    imageUrl={participant.imageUrl}
                    href={participant.href}
                    position={participant.position}
                    points={participant.points}
                    competitionPlaceholder={clubPlaceholder}
                  />
                ))}
              </ul>
            ) : isFixtureLoading ? (
              <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                Loading participants...
              </p>
            ) : isFixtureError ? (
              <p
                role='alert'
                className='rounded-xl border border-danger/20 bg-danger/5 px-4 py-6 text-center text-sm text-danger'
              >
                Unable to load participants.
              </p>
            ) : (
              <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                No participants are available for this edition yet.
              </p>
            )}
          </section>

          <section aria-labelledby='fixture-heading'>
            <div className='mb-3 flex items-end justify-between gap-4'>
              <div>
                <p className='text-sm font-medium text-primary'>Results</p>
                <h2
                  id='fixture-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Fixture
                </h2>
              </div>
              {editionFixture && (
                <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                  {fixture.length} matches
                </span>
              )}
            </div>

            {isFixtureLoading && (
              <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                Loading fixture...
              </p>
            )}
            {isFixtureError && (
              <p
                role='alert'
                className='rounded-xl border border-danger/20 bg-danger/5 px-4 py-6 text-center text-sm text-danger'
              >
                Unable to load the fixture.
              </p>
            )}
            {!isFixtureLoading && !isFixtureError && fixture.length === 0 && (
              <div className='rounded-xl border border-border bg-surface px-4 py-8 text-center'>
                <CalendarDays
                  size={24}
                  className='mx-auto mb-2 text-muted'
                  aria-hidden='true'
                />
                <p className='text-sm text-muted'>
                  No matches are available for this edition yet.
                </p>
              </div>
            )}
            {!isFixtureLoading && !isFixtureError && fixture.length > 0 && (
              <div className='grid gap-3 lg:grid-cols-2'>
                {fixture.map((match) => (
                  <FixtureMatchCard
                    key={match.id}
                    match={match}
                    clubImages={clubImages}
                    nationalTeamImages={nationalTeamImages}
                  />
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default CompetitionEditionDetails;
