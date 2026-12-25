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
  const placeholderImg = `/src/images/placeholders/${placeholderImgName}.png`;
  return (
    <div className='flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1'>
      <img
        src={personImg?.url ?? placeholderImg}
        alt={`${entityName} photo`}
        className='size-full object-contain'
      />
    </div>
  );
};

export default PersonImage;
