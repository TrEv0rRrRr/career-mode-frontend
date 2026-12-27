import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCompleteCareer } from '@/hooks/entities/career/useCompleteCareer.ts';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import Modal from '@/shared/ui/Modal.tsx';
import { CareerState, ImageEntityType } from '@/types/enums.ts';
import {
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  LoaderCircle,
  Shield,
  Trophy,
} from 'lucide-react';
import { useState } from 'react';
import SettingsSection from '../shared/SettingsSection.tsx';

const Career = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isCompletionModalOpen, setIsCompletionModalOpen] = useState(false);
  const [completedCareerId, setCompletedCareerId] = useState<number>();

  const { career } = useCareerContext();

  const { data: clubs = [] } = useClubs();
  const { data: images = [] } = useImages(ImageEntityType.CLUBS);

  const {
    mutate: completeCareer,
    isPending: isCompletingCareer,
    isError: isCompletionError,
    error: completionError,
  } = useCompleteCareer();

  const clubsById = new Map(clubs.map((club) => [club.id, club]));
  const logosById = new Map(images.map((img) => [img.entityId, img.url]));

  const selectedClub = career ? clubsById.get(career?.clubId) : undefined;
  const selectedClubLogo = career ? logosById.get(career.clubId) : undefined;

  const careerStatus =
    career?.completed || career?.id === completedCareerId
      ? CareerState.COMPLETED
      : CareerState.ACTIVE;

  const handleCompletion = () => {
    if (!career || careerStatus === CareerState.COMPLETED || isCompletingCareer)
      return;

    setIsCompletionModalOpen(true);
  };

  const confirmCompletion = () => {
    if (!career || careerStatus === CareerState.COMPLETED || isCompletingCareer)
      return;

    completeCareer(career.id, {
      onSuccess: () => {
        setCompletedCareerId(career.id);
        setIsCompletionModalOpen(false);
      },
    });
  };

  const startDate =
    career?.startDate && new Date(career.startDate).toLocaleDateString();

  const endDate = career?.endDate
    ? new Date(career.endDate).toLocaleDateString()
    : '--';

  return (
    <SettingsSection
      sectionName='Career'
      sectionDescription='Review your current career and manage its status.'
      SectionIcon={BriefcaseBusiness}
      isExpanded={isExpanded}
      setIsExpanded={setIsExpanded}
    >
      <div className='space-y-5'>
        <article className='overflow-hidden rounded-2xl border border-border bg-card'>
          <div className='flex flex-col gap-5 bg-linear-to-br from-primary/10 via-card to-card p-5 sm:flex-row sm:items-center sm:p-6'>
            <div className='flex size-20 shrink-0 items-center justify-center rounded-2xl border border-border bg-background p-3 shadow-sm'>
              {selectedClubLogo ? (
                <img
                  src={selectedClubLogo}
                  alt={selectedClub?.name ?? ''}
                  className='size-full object-contain'
                />
              ) : (
                <Trophy size={32} className='text-primary' aria-hidden='true' />
              )}
            </div>

            <div className='min-w-0 flex-1'>
              <div className='mb-2 flex flex-wrap items-center gap-2'>
                <h3 className='text-xl font-bold text-foreground'>
                  {selectedClub?.name ?? 'Your club'}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    careerStatus === CareerState.COMPLETED
                      ? 'border-muted/30 bg-muted/10 text-muted'
                      : 'border-success/20 bg-success/10 text-success'
                  }`}
                >
                  {careerStatus === CareerState.COMPLETED && (
                    <CheckCircle2 size={13} aria-hidden='true' />
                  )}
                  {careerStatus}
                </span>
              </div>
              <p className='text-sm text-muted'>
                Managed by{' '}
                <span className='font-medium text-foreground'>
                  {career?.managerName ?? '—'}
                </span>
              </p>
            </div>
          </div>

          <div className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-5'>
            <div className='flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3'>
              <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <CalendarDays size={18} aria-hidden='true' />
              </div>
              <div>
                <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Start date
                </p>
                <p className='mt-1 text-sm font-semibold text-foreground'>
                  {startDate || '—'}
                </p>
              </div>
            </div>

            <div className='flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3'>
              <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-background text-muted'>
                <CalendarDays size={18} aria-hidden='true' />
              </div>
              <div>
                <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                  End date
                </p>
                <p className='mt-1 text-sm font-semibold text-foreground'>
                  {endDate}
                </p>
              </div>
            </div>
          </div>
        </article>

        <article className='flex flex-col gap-4 rounded-2xl border border-danger/20 bg-danger/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6'>
          <div className='flex items-start gap-3'>
            <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-danger/10 text-danger'>
              <Shield size={19} aria-hidden='true' />
            </div>
            <div>
              <h3 className='font-semibold text-foreground'>Complete career</h3>
              <p className='mt-1 max-w-xl text-sm leading-relaxed text-muted'>
                Completing this career makes it permanently read-only. You can
                still access its information, but cannot make changes or play
                matches.
              </p>
            </div>
          </div>

          <button
            type='button'
            onClick={handleCompletion}
            disabled={
              !career ||
              careerStatus === CareerState.COMPLETED ||
              isCompletingCareer
            }
            className='flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-danger px-4 text-sm font-semibold text-background transition-colors hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isCompletingCareer && (
              <LoaderCircle
                size={16}
                className='animate-spin'
                aria-hidden='true'
              />
            )}
            {isCompletingCareer
              ? 'Completing...'
              : careerStatus === CareerState.COMPLETED
                ? 'Career completed'
                : 'Complete career'}
          </button>
        </article>
      </div>

      <Modal
        isOpen={isCompletionModalOpen}
        onClose={() => {
          if (!isCompletingCareer) setIsCompletionModalOpen(false);
        }}
      >
        <h2 className='text-lg font-bold text-foreground'>
          Complete this career?
        </h2>
        <p className='mt-2 text-sm leading-relaxed text-muted'>
          This action is permanent. Your career will become read-only, and you
          won’t be able to make changes or play matches.
        </p>
        {isCompletionError && (
          <p role='alert' className='mt-4 text-sm text-danger'>
            {completionError instanceof Error
              ? completionError.message
              : 'Unable to complete this career. Please try again.'}
          </p>
        )}
        <div className='mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
          <button
            type='button'
            onClick={() => setIsCompletionModalOpen(false)}
            disabled={isCompletingCareer}
            className='h-10 rounded-lg border border-border px-4 text-sm font-semibold text-foreground transition-colors hover:bg-background disabled:cursor-not-allowed disabled:opacity-50'
          >
            Cancel
          </button>
          <button
            type='button'
            onClick={confirmCompletion}
            disabled={isCompletingCareer}
            className='flex h-10 items-center justify-center gap-2 rounded-lg bg-danger px-4 text-sm font-semibold text-background transition-colors hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50'
          >
            {isCompletingCareer && (
              <LoaderCircle
                size={16}
                className='animate-spin'
                aria-hidden='true'
              />
            )}
            {isCompletingCareer ? 'Completing...' : 'Confirm completion'}
          </button>
        </div>
      </Modal>
    </SettingsSection>
  );
};

export default Career;
