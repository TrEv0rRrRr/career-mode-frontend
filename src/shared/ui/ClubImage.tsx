interface ClubImageProps {
  primaryColor: string | undefined;
  secondaryColor: string | undefined;
  clubName: string | undefined;
  imgUrl: string | undefined;
  size?: string;
}

const ClubImage = ({
  primaryColor,
  secondaryColor,
  clubName,
  imgUrl,
  size,
}: ClubImageProps) => {
  const placeholderImg = '/src/images/placeholders/club.png';

  return (
    <div
      style={
        {
          '--fromColor': primaryColor,
          '--toColor': secondaryColor,
        } as React.CSSProperties
      }
      className={`${size ?? 'size-16'} rounded-lg bg-linear-to-b from-(--fromColor) to-(--toColor) p-2`}
    >
      <img
        src={imgUrl ?? placeholderImg}
        alt={`${clubName} logo`}
        className='size-full object-contain'
      />
    </div>
  );
};

export default ClubImage;
