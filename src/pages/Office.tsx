import OfficeClubOverview, {
  type OfficeMetric,
} from '@/components/office-page/components/OfficeClubOverview.tsx';
import OfficeFinanceSection from '@/components/office-page/components/OfficeFinanceSection.tsx';
import OfficeHonoursSection from '@/components/office-page/components/OfficeHonoursSection.tsx';
import OfficePageHeader from '@/components/office-page/components/OfficePageHeader.tsx';
import OfficeSquadSection from '@/components/office-page/components/OfficeSquadSection.tsx';
import OfficeTransfersSection from '@/components/office-page/components/OfficeTransfersSection.tsx';
import { getTransferRecords } from '@/components/transfers-page/shared/transfer-record.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import clubPlaceholder from '@/images/placeholders/club.png';
import { ImageEntityType } from '@/types/enums.ts';
import { ChartNoAxesCombined, Crown, Trophy } from 'lucide-react';
import { useMemo } from 'react';

const Office = () => {
  const { career, careerId, isLoading: isCareerLoading } = useCareerContext();

  const clubId = career?.clubId;

  const { club, squad } = useClub(clubId, careerId);

  const clubDate = club.data;

  const isClubLoading = club.isLoading;

  const isClubError = club.isError;

  const squadData = squad.data;

  const isSquadLoading = squad.isLoading;

  const isSquadError = squad.isError;

  const {
    data: seasons,
    isLoading: isSeasonsLoading,
    isError: isSeasonsError,
  } = useSeasons(careerId);

  const { data: players } = usePlayers();

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);

  const { country, countryImg } = useCountries(clubDate?.countryId);

  const clubImage = getEntityImage(clubImages, clubId ?? 0);

  const currentSeason = useMemo(() => {
    const sortedSeasons = [...(seasons ?? [])].sort(
      (first, second) =>
        new Date(second.startDate).getTime() -
        new Date(first.startDate).getTime(),
    );

    return (
      sortedSeasons.find((season) => !season.completed) ?? sortedSeasons[0]
    );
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
            transfer.fromClub?.id === clubId || transfer.toClub?.id === clubId,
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

  const metrics: OfficeMetric[] = [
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
      detail: clubStats
        ? `${clubStats.gf} scored · ${clubStats.ga} conceded`
        : 'Season stats',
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
      <OfficePageHeader />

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

      {clubDate && (
        <>
          <OfficeClubOverview
            club={clubDate}
            clubImage={clubImage}
            country={country}
            countryImg={countryImg}
            metrics={metrics}
            clubPlaceholder={clubPlaceholder}
          />

          {isSeasonsError && (
            <p
              role='alert'
              className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-6 text-center text-sm text-danger'
            >
              Unable to load this career's season history.
            </p>
          )}

          <div className='grid gap-6 xl:grid-cols-2'>
            <OfficeSquadSection
              squad={squadData}
              isLoading={isSquadLoading}
              isError={isSquadError}
            />
            <OfficeFinanceSection />
          </div>

          {!isSeasonsError && (
            <>
              <OfficeHonoursSection trophies={trophies} />
              <OfficeTransfersSection
                transfers={clubTransfers}
                playerById={playerById}
                clubImages={clubImages}
                playerImages={playerImages}
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Office;
