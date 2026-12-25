import type { Image } from '@/entities/image.ts';

type CountryImgProps = {
  countryImg: Image | undefined;
  countryName: string | undefined;
  withMarginTop?: boolean;
};

const CountryImg = ({
  countryImg,
  countryName,
  withMarginTop = false,
}: CountryImgProps) => {
  return (
    <div className={`flex items-center gap-2 ${withMarginTop && 'mt-1'}`}>
      {/* acá irá la img de la bandera */}
      {countryImg && (
        <img
          src={countryImg.url}
          alt={`${countryName ?? 'Country'} flag`}
          className='size-4 rounded-full object-cover'
        />
      )}
      <span className='text-sm text-muted'>{countryName}</span>
    </div>
  );
};

export default CountryImg;
