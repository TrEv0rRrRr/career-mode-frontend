import { usePositions } from '@/hooks/entities/player/usePositions.ts';

interface PlayerPrimaryPositionProps {
  playerId: number;
  className?: string;
}

const PlayerPrimaryPosition = ({
  playerId,
  className,
}: PlayerPrimaryPositionProps) => {
  const { data: positions, isLoading, isError } = usePositions(playerId);
  const primaryPosition = positions?.find((position) => position.isPrimary);

  const label = primaryPosition
    ? `${primaryPosition.name} (${primaryPosition.code})`
    : isLoading
      ? 'Loading position...'
      : isError
        ? 'Position unavailable'
        : 'No primary position';

  return (
    <span className={className} title={primaryPosition?.name}>
      {label}
    </span>
  );
};

export default PlayerPrimaryPosition;
