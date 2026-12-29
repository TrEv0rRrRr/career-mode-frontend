import TransferList from '@/components/transfers-page/components/TransferList.tsx';
import { getTransferRecords } from '@/components/transfers-page/shared/transfer-record.ts';
import TransferFilters, {
  type TransferDirection,
  type TransferTeamOption,
  type TransferTypeFilter,
} from '@/components/transfers-page/shared/TransferFilters';
import TransfersPagination from '@/components/transfers-page/shared/ui/TransfersPagination';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import { ImageEntityType } from '@/types/enums.ts';
import axios from 'axios';
import { ArrowLeftRight } from 'lucide-react';
import { useMemo, useState } from 'react';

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
  const { data: clubImages } = useImages(ImageEntityType.CLUBS);
  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);

  const [selectedTeamId, setSelectedTeamId] = useState('all');
  const [selectedTransferType, setSelectedTransferType] =
    useState<TransferTypeFilter>('all');
  const [direction, setDirection] = useState<TransferDirection>('all');
  const [selectedSeasonId, setSelectedSeasonId] = useState('all');
  const [playerName, setPlayerName] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const transfers = useMemo(() => getTransferRecords(seasons), [seasons]);

  const teamOptions: TransferTeamOption[] = useMemo(() => {
    const teams = new Map<number, string>();

    for (const transfer of transfers) {
      for (const club of [transfer.fromClub, transfer.toClub]) {
        if (club?.id != null && club.name) {
          teams.set(club.id, club.name);
        }
      }
    }

    return [...teams.entries()]
      .map(([id, label]) => ({ id, label }))
      .sort((first, second) => first.label.localeCompare(second.label));
  }, [transfers]);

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

  const filteredTransfers = useMemo(() => {
    const normalizedPlayerName = playerName.trim().toLocaleLowerCase();
    const selectedTeam =
      selectedTeamId === 'all' ? undefined : Number(selectedTeamId);

    return [...transfers]
      .filter((transfer) => {
        const isArrival =
          selectedTeam !== undefined && transfer.toClub?.id === selectedTeam;
        const isDeparture =
          selectedTeam !== undefined && transfer.fromClub?.id === selectedTeam;
        const matchesDirection =
          direction === 'all' ||
          (direction === 'arrivals' && isArrival) ||
          (direction === 'departures' && isDeparture);
        const matchesTeam =
          selectedTeam === undefined ||
          transfer.fromClub?.id === selectedTeam ||
          transfer.toClub?.id === selectedTeam;
        const matchesTransferType =
          selectedTransferType === 'all' ||
          transfer.type === selectedTransferType;
        const matchesSeason =
          selectedSeasonId === 'all' ||
          String(transfer.seasonId) === selectedSeasonId;
        const matchesPlayer = transfer.player.name
          .toLocaleLowerCase()
          .includes(normalizedPlayerName);

        return (
          matchesTeam &&
          matchesDirection &&
          matchesTransferType &&
          matchesSeason &&
          matchesPlayer
        );
      })
      .sort(
        (first, second) =>
          new Date(second.date).getTime() - new Date(first.date).getTime(),
      );
  }, [
    direction,
    playerName,
    selectedSeasonId,
    selectedTeamId,
    selectedTransferType,
    transfers,
  ]);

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
    ? (seasonsError.response?.data?.message ?? seasonsError.message)
    : seasonsError instanceof Error
      ? seasonsError.message
      : 'Unable to load transfers. Please try again.';

  const updateDirection = (value: TransferDirection) => {
    setDirection(value);
    setCurrentPage(1);
  };

  const updateTransferType = (value: TransferTypeFilter) => {
    setSelectedTransferType(value);
    setCurrentPage(1);
  };

  const updateTeam = (value: string) => {
    setSelectedTeamId(value);
    if (value === 'all') setDirection('all');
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
            Filter all career transfers by team, type, season, direction, or
            player.
          </p>
        </div>
      </header>

      <TransferFilters
        teamId={selectedTeamId}
        teams={teamOptions}
        onTeamChange={updateTeam}
        transferType={selectedTransferType}
        onTransferTypeChange={updateTransferType}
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
            clubImages={clubImages}
            playerImages={playerImages}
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
