import TransferList from '@/components/transfers-page/components/TransferList.tsx';
import { getTransferRecords } from '@/components/transfers-page/shared/transfer-record.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import clubPlaceholder from '@/images/placeholders/club.png';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import {
  ArrowLeftRight,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Coins,
  Crown,
  MapPin,
  Trophy,
  Users,
} from 'lucide-react';
import { useMemo } from 'react';
import { Link } from 'react-router';

const Office = () => {
  const { career, careerId, isLoading: isCareerLoading } = useCareerContext();
  const clubId = career?.clubId;
  const {
    data: club,
    isLoading: isClubLoading,
    isError: isClubError,
  } = useClub(clubId);
  const {
    data: seasons,
    isLoading: isSeasonsLoading,
    isError: isSeasonsError,
  } = useSeasons(careerId);
  const { data: players } = usePlayers();
  const { data: clubImages } = useImages(ImageEntityType.CLUBS);
  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);
  const { country, countryImg } = useCountries(club?.countryId);

  const clubImage = getEntityImage(clubImages, clubId ?? 0);

  const currentSeason = useMemo(() => {
    const sortedSeasons = [...(seasons ?? [])].sort(
      (first, second) =>
        new Date(second.startDate).getTime() -
        new Date(first.startDate).getTime(),
    );

    return sortedSeasons.find((season) => !season.completed) ?? sortedSeasons[0];
  }, [seasons]);

  const clubStats = currentSeason?.clubSeasonStats.find(
    (seasonStats) => seasonStats.club.id === clubId,
  );

  const transferRecords = useMemo(() => getTransferRecords(seasons), [seasons]);

  const clubTransfers = useMemo(
    () =>
      transferRecords
        .filter(
          (transfer) =>
            transfer.fromClub?.id === clubId ||
            transfer.toClub?.id === clubId,
        )
        .sort(
          (first, second) =>
            new Date(second.date).getTime() - new Date(first.date).getTime(),
        ),
    [clubId, transferRecords],
  );

  const trophies = useMemo(
    () =>
      (seasons ?? [])
        .flatMap((season) =>
          season.competitionEditions
            .filter((edition) => edition.winnerTeam?.id === clubId)
            .map((edition) => ({
              id: edition.id,
              competitionId: edition.competition.id,
              competitionName: edition.competition.name,
              seasonCode: season.code,
            })),
        )
        .sort((first, second) =>
          second.seasonCode.localeCompare(first.seasonCode, undefined, {
            numeric: true,
          }),
        ),
    [clubId, seasons],
  );

  const playerById = useMemo(
    () => new Map(players?.map((player) => [player.id, player])),
    [players],
  );

  const isLoading = isCareerLoading || isClubLoading || isSeasonsLoading;

  const metrics = [
    {
      label: 'Matches played',
      value: clubStats?.played ?? '—',
      detail: currentSeason ? `Season ${currentSeason.code}` : 'No season data',
      Icon: ChartNoAxesCombined,
    },
    {
      label: 'W · D · L',
      value: clubStats
        ? `${clubStats.wins} · ${clubStats.draws} · ${clubStats.losses}`
        : '—',
      detail: 'Wins · draws · losses',
      Icon: Trophy,
    },
    {
      label: 'Goal difference',
      value: clubStats ? `${clubStats.gd > 0 ? '+' : ''}${clubStats.gd}` : '—',
      detail: clubStats ? `${clubStats.gf} scored · ${clubStats.ga} conceded` : 'Season stats',
      Icon: ChartNoAxesCombined,
    },
    {
      label: 'Club honours',
      value: trophies.length,
      detail: 'Titles in this career',
      Icon: Crown,
    },
  ];

  return (
    <div className='flex w-full flex-col gap-6'>
      <header className='flex items-center gap-4 border-b border-border pb-6'>
        <div className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
          <BriefcaseBusiness size={24} aria-hidden='true' />
        </div>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
            Club management
          </p>
          <h1 className='mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
            Office
          </h1>
          <p className='mt-1 text-sm text-muted'>
            Your club's command center for squad, transfers, performance, and honours.
          </p>
        </div>
      </header>

      {isLoading && (
        <div className='rounded-xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading club office...
        </div>
      )}

      {!isLoading && !career && (
        <div className='rounded-xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Select a career to open your club office.
        </div>
      )}

      {!isLoading && career && (isClubError || !club) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load your club. Please try again.
        </p>
      )}

      {club && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/15 via-card to-card p-6 text-center sm:flex-row sm:p-8 sm:text-left'>
              <div className='flex size-28 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-3 sm:size-32'>
                <img
                  src={clubImage?.url ?? clubPlaceholder}
                  alt={`${club.name} crest`}
                  className='size-full object-contain'
                />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                  Your club
                </p>
                <h2 className='mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
                  {club.name}
                </h2>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  <CountryImg
                    countryImg={countryImg || undefined}
                    countryName={country || undefined}
                    size='md'
                  />
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {club.confederation}
                  </span>
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {club.shortName}
                  </span>
                </div>
              </div>
              <div className='flex flex-wrap justify-center gap-2 sm:justify-end'>
                <Link
                  to={`/clubs/${club.id}`}
                  className='rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
                >
                  Club profile
                </Link>
                <Link
                  to={`/stadiums/${club.stadium.id}`}
                  className='flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
                >
                  <MapPin size={14} aria-hidden='true' />
                  {club.stadium.name}
                </Link>
              </div>
            </header>

            <section
              aria-label='Club overview'
              className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-4'
            >
              {metrics.map(({ label, value, detail, Icon }) => (
                <article
                  key={label}
                  className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'
                >
                  <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <Icon size={19} aria-hidden='true' />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      {label}
                    </p>
                    <p className='mt-1 truncate text-lg font-bold tabular-nums text-foreground'>
                      {value}
                    </p>
                    <p className='truncate text-[11px] text-muted'>{detail}</p>
                  </div>
                </article>
              ))}
            </section>
          </main>

          {isSeasonsError ? (
            <p
              role='alert'
              className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-6 text-center text-sm text-danger'
            >
              Unable to load this career's season history.
            </p>
          ) : (
            <>
              <div className='grid gap-6 xl:grid-cols-2'>
                <section
                  aria-labelledby='squad-heading'
                  className='rounded-2xl border border-border bg-surface p-5 sm:p-6'
                >
                  <div className='flex items-start gap-3'>
                    <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                      <Users size={19} aria-hidden='true' />
                    </div>
                    <div>
                      <p className='text-sm font-medium text-primary'>
                        Squad
                      </p>
                      <h2
                        id='squad-heading'
                        className='mt-1 text-lg font-semibold text-foreground'
                      >
                        Player roster
                      </h2>
                    </div>
                  </div>
                  <p className='mt-4 text-sm leading-6 text-muted'>
                    The player data available to this page does not include
                    current club membership yet, so it cannot reliably identify
                    your squad.
                  </p>
                  <Link
                    to='/players'
                    className='mt-4 inline-flex rounded-lg border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
                  >
                    Browse player directory
                  </Link>
                </section>

                <section
                  aria-labelledby='finance-heading'
                  className='rounded-2xl border border-border bg-surface p-5 sm:p-6'
                >
                  <div className='flex items-start gap-3'>
                    <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                      <Coins size={19} aria-hidden='true' />
                    </div>
                    <div>
                      <p className='text-sm font-medium text-primary'>
                        Club finances
                      </p>
                      <h2
                        id='finance-heading'
                        className='mt-1 text-lg font-semibold text-foreground'
                      >
                        Financial outlook
                      </h2>
                    </div>
                  </div>
                  <p className='mt-4 text-sm leading-6 text-muted'>
                    Budget, wages, and future projections will appear here once
                    the finance data service is available.
                  </p>
                  <span className='mt-4 inline-flex rounded-full bg-elevated px-3 py-1 text-xs font-semibold text-muted'>
                    Coming soon
                  </span>
                </section>
              </div>

              <section aria-labelledby='honours-heading'>
                <div className='mb-4 flex items-end justify-between gap-4'>
                  <div>
                    <p className='text-sm font-medium text-primary'>
                      Club history
                    </p>
                    <h2
                      id='honours-heading'
                      className='mt-1 text-xl font-semibold text-foreground'
                    >
                      Honours
                    </h2>
                  </div>
                  <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                    {trophies.length} titles
                  </span>
                </div>

                {trophies.length > 0 ? (
                  <ul className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
                    {trophies.map((trophy) => (
                      <li key={trophy.id}>
                        <Link
                          to={`/competitions/${trophy.competitionId}/editions/${trophy.id}`}
                          className='group flex h-full items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-elevated'
                        >
                          <span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-warning/10 text-warning'>
                            <Trophy size={19} aria-hidden='true' />
                          </span>
                          <span className='min-w-0 flex-1'>
                            <span className='block truncate text-sm font-semibold text-foreground group-hover:text-primary'>
                              {trophy.competitionName}
                            </span>
                            <span className='mt-1 block text-xs text-muted'>
                              Season {trophy.seasonCode}
                            </span>
                          </span>
                          <Crown
                            size={16}
                            className='shrink-0 text-warning'
                            aria-hidden='true'
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                    No titles recorded for this club yet.
                  </p>
                )}
              </section>

              <section aria-labelledby='club-transfers-heading'>
                <div className='mb-4 flex flex-wrap items-end justify-between gap-4'>
                  <div>
                    <p className='text-sm font-medium text-primary'>
                      Squad movement
                    </p>
                    <h2
                      id='club-transfers-heading'
                      className='mt-1 text-xl font-semibold text-foreground'
                    >
                      Your club's transfers
                    </h2>
                  </div>
                  <div className='flex items-center gap-3'>
                    <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                      {clubTransfers.length} transfers
                    </span>
                    <Link
                      to='/transfers'
                      className='inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline'
                    >
                      <ArrowLeftRight size={14} aria-hidden='true' />
                      Global transfer history
                    </Link>
                  </div>
                </div>
                <TransferList
                  transfers={clubTransfers.slice(0, 5)}
                  playerById={playerById}
                  clubImages={clubImages}
                  playerImages={playerImages}
                />
              </section>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Office;
