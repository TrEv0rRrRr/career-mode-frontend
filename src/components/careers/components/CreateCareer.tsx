import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { careerKeys } from '@/hooks/entities/career/career-keys.ts';
import { useCreateCareer } from '@/hooks/entities/career/useCareer.ts';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQueryClient } from '@tanstack/react-query';
import { Check, Search, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate } from 'react-router';
import { z } from 'zod';

const createCareerSchema = z.object({
  managerName: z
    .string()
    .trim()
    .min(2, 'Manager name must be at least 2 characters'),
  clubId: z.number().positive('Select a club'),
});

type CreateCareerForm = z.infer<typeof createCareerSchema>;

const CreateCareer = () => {
  const [search, setSearch] = useState('');
  const [selectedClubId, setSelectedClubId] = useState(0);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { setCareerId } = useCareerContext();

  const { data: clubs = [], isLoading: isClubsLoading } = useClubs();
  const { data: images = [] } = useImages(ImageEntityType.CLUBS);
  const { mutate: createCareer, isPending, isError, error } =
    useCreateCareer();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateCareerForm>({
    resolver: zodResolver(createCareerSchema),
    defaultValues: {
      managerName: '',
      clubId: 0,
    },
  });

  const logosById = new Map(images.map((image) => [image.entityId, image.url]));
  const filteredClubs = clubs.filter((club) =>
    club.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const onSubmit: SubmitHandler<CreateCareerForm> = (data) => {
    createCareer(data, {
      onSuccess: async (career) => {
        await queryClient.invalidateQueries({ queryKey: careerKeys.all });
        setCareerId(career.id);
        navigate('/', { replace: true });
      },
    });
  };

  return (
    <main className='flex min-h-screen items-center justify-center bg-background px-4 py-10'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='w-full max-w-3xl rounded-2xl border border-border bg-card p-6 shadow-xl sm:p-8'
      >
        <input type='hidden' {...register('clubId', { valueAsNumber: true })} />

        <div className='mb-8'>
          <p className='mb-2 text-sm font-semibold text-primary'>
            NEW CAREER
          </p>
          <h1 className='text-3xl font-bold tracking-tight text-foreground'>
            Start your journey
          </h1>
          <p className='mt-2 text-sm text-muted'>
            Choose your name and the club you will manage.
          </p>
        </div>

        <div className='mb-7'>
          <label
            htmlFor='managerName'
            className='mb-2 block text-sm font-medium text-foreground'
          >
            Manager name
          </label>
          <div className='relative'>
            <UserRound
              size={18}
              className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
              aria-hidden='true'
            />
            <input
              id='managerName'
              {...register('managerName')}
              type='text'
              autoComplete='name'
              placeholder='Enter your manager name'
              className='h-12 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
            />
          </div>
          {errors.managerName && (
            <p className='mt-2 text-xs text-danger'>
              {errors.managerName.message}
            </p>
          )}
        </div>

        <div>
          <div className='mb-2 flex items-end justify-between gap-4'>
            <label className='text-sm font-medium text-foreground'>
              Starting club
            </label>
            {selectedClubId > 0 && (
              <button
                type='button'
                onClick={() => {
                  setSelectedClubId(0);
                  setValue('clubId', 0, { shouldValidate: true });
                }}
                className='text-xs font-medium text-muted hover:text-foreground'
              >
                Clear selection
              </button>
            )}
          </div>

          <div className='relative mb-3'>
            <Search
              size={18}
              className='pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted'
              aria-hidden='true'
            />
            <input
              type='search'
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder='Search clubs'
              className='h-11 w-full rounded-xl border border-border bg-background pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
            />
          </div>

          {errors.clubId && (
            <p className='mb-2 text-xs text-danger'>{errors.clubId.message}</p>
          )}

          <div className='grid max-h-72 grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2'>
            {isClubsLoading ? (
              <p className='col-span-full py-10 text-center text-sm text-muted'>
                Loading clubs...
              </p>
            ) : filteredClubs.length > 0 ? (
              filteredClubs.map((club) => {
                const isSelected = selectedClubId === club.id;
                const logo = logosById.get(club.id);

                return (
                  <button
                    key={club.id}
                    type='button'
                    onClick={() => {
                      setSelectedClubId(club.id);
                      setValue('clubId', club.id, { shouldValidate: true });
                    }}
                    aria-pressed={isSelected}
                    className={`flex min-h-16 items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-background hover:border-primary/50'
                    }`}
                  >
                    {logo ? (
                      <img
                        src={logo}
                        alt=''
                        className='size-10 shrink-0 object-contain'
                      />
                    ) : (
                      <span
                        className='flex size-10 shrink-0 items-center justify-center rounded-lg text-sm font-bold'
                        style={{
                          backgroundColor: club.primaryColor,
                          color: club.secondaryColor,
                        }}
                      >
                        {club.name.slice(0, 2).toUpperCase()}
                      </span>
                    )}

                    <span className='min-w-0 flex-1'>
                      <span className='block truncate text-sm font-semibold text-foreground'>
                        {club.name}
                      </span>
                      <span className='block truncate text-xs text-muted'>
                        {club.stadium}
                      </span>
                    </span>

                    {isSelected && (
                      <Check
                        size={18}
                        className='shrink-0 text-primary'
                        aria-hidden='true'
                      />
                    )}
                  </button>
                );
              })
            ) : (
              <p className='col-span-full py-10 text-center text-sm text-muted'>
                No clubs found.
              </p>
            )}
          </div>
        </div>

        <div className='mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
          <button
            type='button'
            onClick={() => navigate(-1)}
            className='h-12 rounded-xl border border-border px-5 font-semibold text-foreground transition-colors hover:bg-background'
          >
            Cancel
          </button>
          <button
            type='submit'
            disabled={isPending}
            className='h-12 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60'
          >
            {isPending ? 'Creating career...' : 'Create career'}
          </button>
        </div>

        {isError && (
          <p role='alert' className='mt-4 text-right text-sm text-danger'>
            {error instanceof Error
              ? error.message
              : 'Could not create the career. Please try again.'}
          </p>
        )}
      </form>
    </main>
  );
};

export default CreateCareer;