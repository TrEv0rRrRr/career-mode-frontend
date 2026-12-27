import TransferList from '@/components/transfers-page/components/TransferList.tsx';
import TransferFilters, {
  type TransferDirection,
} from '@/components/transfers-page/ui/TransferFilters.tsx';
import TransfersPagination from '@/components/transfers-page/ui/TransfersPagination.tsx';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import axios from 'axios';
import { ArrowLeftRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ImageEntityType } from '@/types/enums.ts';

const TRANSFERS_PER_PAGE = 10;

const Transfers = () => {
  const { career, careerId, isLoading: isCareerLoading } = useCareerContext();
  const {
    data: seasons,
    isLoading: isSeasonsLoading,
    isError: isSeasonsError,
    error: seasonsError,
  } = useSeasons(careerId);
  const { data: players, isLoading: isPlayersLoading } = usePlayers();
  const { data: countries } = useCountries();
  const { data: clubImages } = useImages(ImageEntityType.CLUBS);
  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);
  const { data: countryImages } = useImages(ImageEntityType.COUNTRIES);

  const [direction, setDirection] = useState<TransferDirection>('all');
  const [selectedSeasonId, setSelectedSeasonId] = useState('all');
  const [playerName, setPlayerName] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const transfers = useMemo(
    () =>
      (seasons ?? []).flatMap((season) =>
        season.transfers.map((transfer) => ({
          ...transfer,
          seasonId: season.id,
          seasonCode: season.code,
        })),
      ),
    [seasons],
  );
  const seasonLabels = useMemo(() => {
    return new Map(
      (seasons ?? []).map((season) => [season.id, season.code] as const),
    );
  }, [seasons]);

  const seasonOptions = useMemo(
    () =>
      [...seasonLabels.entries()]
        .map(([id, label]) => ({ id, label }))
        .sort((first, second) => first.id - second.id),
    [seasonLabels],
  );
  const playerById = useMemo(
    () => new Map(players?.map((player) => [player.id, player])),
    [players],
  );
  const countryNames = useMemo(
    () => new Map(countries?.map((country) => [country.id, country.name])),
    [countries],
  );

  const filteredTransfers = useMemo(() => {
    const normalizedPlayerName = playerName.trim().toLocaleLowerCase();

    return [...transfers]
      .filter((transfer) => {
        const isArrival = transfer.toClub?.id === career?.clubId;
        const isDeparture = transfer.fromClub?.id === career?.clubId;
        const matchesDirection =
          direction === 'all' ||
          (direction === 'arrivals' && isArrival) ||
          (direction === 'departures' && isDeparture);
        const matchesSeason =
          selectedSeasonId === 'all' ||
          String(transfer.seasonId) === selectedSeasonId;
        const matchesPlayer = transfer.player.name
          .toLocaleLowerCase()
          .includes(normalizedPlayerName);

        return matchesDirection && matchesSeason && matchesPlayer;
      })
      .sort(
        (first, second) =>
          new Date(second.date).getTime() - new Date(first.date).getTime(),
      );
  }, [career?.clubId, direction, playerName, selectedSeasonId, transfers]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredTransfers.length / TRANSFERS_PER_PAGE),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const visibleTransfers = filteredTransfers.slice(
    (safeCurrentPage - 1) * TRANSFERS_PER_PAGE,
    safeCurrentPage * TRANSFERS_PER_PAGE,
  );
  const isLoading = isCareerLoading || isSeasonsLoading || isPlayersLoading;
  const seasonErrorMessage = axios.isAxiosError<{ message?: string }>(
    seasonsError,
  )
    ? seasonsError.response?.data?.message ?? seasonsError.message
    : seasonsError instanceof Error
      ? seasonsError.message
      : 'Unable to load transfers. Please try again.';

  const updateDirection = (value: TransferDirection) => {
    setDirection(value);
    setCurrentPage(1);
  };

  const updateSeason = (value: string) => {
    setSelectedSeasonId(value);
    setCurrentPage(1);
  };

  const updatePlayerName = (value: string) => {
    setPlayerName(value);
    setCurrentPage(1);
  };

  return (
    <div className='flex w-full flex-col gap-6'>
      <header className='flex items-center gap-4 border-b border-border pb-6'>
        <ArrowLeftRight
          size={28}
          className='shrink-0 text-primary'
          aria-hidden='true'
        />
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
            Squad movement
          </p>
          <h1 className='mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
            Transfers
          </h1>
          <p className='mt-1 text-sm text-muted'>
            Review arrivals, departures, and player fees.
          </p>
        </div>
      </header>

      <TransferFilters
        direction={direction}
        onDirectionChange={updateDirection}
        seasonId={selectedSeasonId}
        seasons={seasonOptions}
        onSeasonChange={updateSeason}
        playerName={playerName}
        onPlayerNameChange={updatePlayerName}
      />

      {isLoading && (
        <div className='rounded-xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading transfers...
        </div>
      )}

      {!isLoading && (isSeasonsError || !career) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          {!career
            ? 'Select a career to see its transfers.'
            : seasonErrorMessage}
        </p>
      )}

      {!isLoading && !isSeasonsError && career && (
        <>
          <div className='flex items-center justify-between'>
            <h2 className='text-lg font-semibold text-foreground'>
              Transfer history
            </h2>
            <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
              {filteredTransfers.length}{' '}
              {filteredTransfers.length === 1 ? 'transfer' : 'transfers'}
            </span>
          </div>

          <TransferList
            transfers={visibleTransfers}
            playerById={playerById}
            countryNames={countryNames}
            clubImages={clubImages}
            playerImages={playerImages}
            countryImages={countryImages}
          />

          <TransfersPagination
            currentPage={safeCurrentPage}
            totalPages={totalPages}
            totalItems={filteredTransfers.length}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
};

export default Transfers;
