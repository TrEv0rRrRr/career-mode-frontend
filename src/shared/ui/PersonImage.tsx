import type { Image } from '@/entities/image.ts';

interface PersonImageProps {
  personImg: Image | undefined;
  placeholderImgName: 'player' | 'manager';
  entityName: string;
}

const PersonImage = ({
  personImg,
  placeholderImgName,
  entityName,
}: PersonImageProps) => {
  return (
    <div className='flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1'>
      {personImg ? (
        <img
          src={personImg?.url}
          alt={`${entityName} photo`}
          className='size-full object-contain'
        />
      ) : (
        <img
          src={`/src/images/placeholders/${placeholderImgName}.png`}
          alt={`${entityName} photo`}
          className='size-full object-contain'
        />
      )}
    </div>
  );
};

export default PersonImage;
