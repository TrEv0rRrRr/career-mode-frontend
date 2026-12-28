import type { Image } from '@/entities/image.ts';

type CountryImgProps = {
  countryImg: Image | 0 | null | undefined;
  countryName: string | 0 | null | undefined;
  withMarginTop?: boolean;
  size?: 'sm' | 'md' | 'lg';
};

const CountryImg = ({
  countryImg,
  countryName,
  withMarginTop = false,
  size = 'sm',
}: CountryImgProps) => {
  const imageSize = {
    sm: 'size-4',
    md: 'size-5',
    lg: 'size-6',
  }[size];

  return (
    <div className={`flex items-center gap-2 ${withMarginTop ? 'mt-1' : ''}`}>
      {countryImg && (
        <img
          src={countryImg.url}
          alt={`${countryName ?? 'Country'} flag`}
          className={`${imageSize} shrink-0 rounded-full object-cover`}
        />
      )}
      <span className='text-sm text-muted'>{countryName}</span>
    </div>
  );
};

export default CountryImg;
