import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { Check, ChevronsUpDown, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';

const CareersSelector = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const { careerId, careers = [], setCareerId } = useCareerContext();

  const { data: clubs = [] } = useClubs();
  const { data: images = [] } = useImages(ImageEntityType.CLUBS);

  const clubsById = new Map(clubs.map((club) => [club.id, club]));
  const logosById = new Map(images.map((img) => [img.entityId, img.url]));

  const selectedCareer = careers.find((career) => career.id === careerId);
  const selectedClub = selectedCareer
    ? clubsById.get(selectedCareer.clubId)
    : undefined;

  const handleSelectCareer = (id: number) => {
    setCareerId(id);
    setIsOpen(false);
  };

  return (
    <div className='relative'>
      <button
        type='button'
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className='flex h-10 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm transition-colors hover:border-primary/50 cursor-pointer'
      >
        {selectedCareer ? (
          <>
            <span className='font-medium text-foreground'>
              {selectedCareer.managerName}
            </span>

            <span className='text-muted'>–</span>

            {logosById.get(selectedCareer.clubId) && (
              <img
                src={logosById.get(selectedCareer.clubId)}
                alt=''
                className='size-6 object-contain'
              />
            )}

            <span className='text-foreground'>{selectedClub?.name}</span>
          </>
        ) : (
          <span className='text-muted'>Select career</span>
        )}

        <ChevronsUpDown size={15} className='text-muted' />
      </button>

      {isOpen && (
        <div className='absolute right-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-lg border border-border bg-card shadow-lg'>
          <div className='border-b border-border px-3 py-2'>
            <p className='text-xs font-medium text-muted'>YOUR CAREERS</p>
          </div>

          <div className='max-h-64 overflow-y-auto p-1'>
            {careers.map((career) => {
              const club = clubsById.get(career.clubId);
              const logo = logosById.get(career.clubId);
              const isSelected = career.id === careerId;

              return (
                <button
                  key={career.id}
                  type='button'
                  onClick={() => handleSelectCareer(career.id)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors hover:bg-background ${
                    isSelected ? 'bg-primary/10' : ''
                  }`}
                >
                  {logo && (
                    <img
                      src={logo}
                      alt=''
                      className='size-8 shrink-0 object-contain'
                    />
                  )}

                  <div className='min-w-0 flex-1'>
                    <p className='truncate text-sm font-medium text-foreground'>
                      {career.managerName}
                    </p>
                    <p className='truncate text-xs text-muted'>
                      {club?.name ?? 'Unknown club'}
                    </p>
                  </div>

                  {isSelected && (
                    <Check size={16} className='shrink-0 text-primary' />
                  )}
                </button>
              );
            })}
          </div>

          <div className='border-t border-border p-2'>
            <Link
              to='/careers/new'
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-background hover:text-foreground'
            >
              <Plus size={16} />
              Create new career
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareersSelector;
