import type { Manager } from '@/entities/manager.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { getPersonAge } from '@/helpers/getPersonAge.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { useManager } from '@/hooks/entities/manager/useManager.ts';
import managerPlaceholder from '@/images/placeholders/manager.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import HistorySection from '@/shared/ui/HistorySection.tsx';
import HistoryTeamEntry from '@/shared/ui/HistoryTeamEntry.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { Cake, CalendarDays, Globe2 } from 'lucide-react';
import { useParams } from 'react-router';

const getManagerAge = (manager: Manager) =>
  getPersonAge(manager.birthDate, new Date());

const ManagerDetails = () => {
  const { careerId } = useCareerContext();

  const { managerId } = useParams();

  const id = Number(managerId);

  const hasValidId = Number.isInteger(id) && id > 0;

  const { manager, clubHistory, nationalTeamHistory } = useManager(
    hasValidId ? id : undefined,
    careerId,
  );

  const managerData = manager.data;

  const isLoading = manager.isLoading;

  const isError = manager.isError;

  const { countriesQuery, country, countryImg } = useCountries(
    managerData?.countryId,
  );

  const { data: managerImages } = useImages(ImageEntityType.MANAGERS);
  const managerImg = manager ? getEntityImage(managerImages, id) : undefined;

  const countryDetails = countriesQuery.data?.find(
    (item) => item.id === managerData?.countryId,
  );
  const managerAge = managerData ? getManagerAge(managerData) : '—';

  return (
    <EntityDetailsPage entityId={id}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid manager ID.
        </p>
      )}

      {isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading manager...
        </div>
      )}

      {!isLoading && (isError || (hasValidId && !manager)) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this manager. Please try again.
        </p>
      )}

      {managerData && (
        <main className='overflow-hidden rounded-2xl border border-border bg-card'>
          <header className='relative isolate overflow-hidden bg-linear-to-br from-primary/15 via-card to-card p-6 sm:p-8'>
            <div
              aria-hidden='true'
              className='pointer-events-none absolute -right-16 -top-24 -z-10 size-80 rounded-full border border-primary/10'
            />
            <div className='flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left'>
              <div className='size-40 shrink-0 overflow-hidden rounded-full border-4 border-background bg-elevated shadow-xl ring-1 ring-border sm:size-48'>
                <img
                  src={managerImg?.url ?? managerPlaceholder}
                  alt={`${managerData.name} portrait`}
                  className='size-full object-cover'
                />
              </div>

              <div className='min-w-0 flex-1'>
                <span className='inline-flex rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-primary'>
                  Manager profile
                </span>
                <h1 className='mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {managerData.name}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  <CountryImg
                    countryImg={countryImg || undefined}
                    countryName={country || undefined}
                    size='lg'
                  />
                  {countryDetails?.confederation && (
                    <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                      {countryDetails.confederation}
                    </span>
                  )}
                </div>
                <p className='mt-5 text-sm text-muted'>
                  {managerAge === '—'
                    ? 'Age unavailable'
                    : `${managerAge} years old`}
                </p>
              </div>
            </div>
          </header>

          <section
            aria-label='Manager details'
            className='grid gap-3 border-t border-border p-4 sm:grid-cols-3 sm:p-6'
          >
            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <CalendarDays size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Age
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {managerAge === '—' ? '—' : `${managerAge} years`}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Cake size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Date of birth
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {formatDate(managerData.birthDate)}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Globe2 size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Confederation
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {countryDetails?.confederation ?? '—'}
                </p>
              </div>
            </article>
          </section>
        </main>
      )}

      {managerData && (
        <>
          <HistorySection
            title='Club history'
            hasCareer={careerId !== undefined}
            isLoading={clubHistory.isLoading}
            isError={clubHistory.isError}
            isEmpty={clubHistory.data?.length === 0}
            errorMessage="Unable to load this manager's club history."
            emptyMessage='No clubs are recorded for this manager in the selected career.'
          >
            <ul className='overflow-hidden rounded-xl border border-border bg-surface'>
              {clubHistory.data?.map((entry) => (
                <HistoryTeamEntry
                  key={entry.id}
                  teamName={entry.club.name}
                  countryId={entry.club.countryId}
                  startDate={entry.startDate}
                  endDate={entry.endDate}
                  href={`/clubs/${entry.club.id}`}
                />
              ))}
            </ul>
          </HistorySection>

          <HistorySection
            title='National team history'
            hasCareer={careerId !== undefined}
            isLoading={nationalTeamHistory.isLoading}
            isError={nationalTeamHistory.isError}
            isEmpty={nationalTeamHistory.data?.length === 0}
            errorMessage="Unable to load this manager's national team history."
            emptyMessage='No national teams are recorded for this manager in the selected career.'
          >
            <ul className='overflow-hidden rounded-xl border border-border bg-surface'>
              {nationalTeamHistory.data?.map((entry) => (
                <HistoryTeamEntry
                  key={entry.id}
                  teamName={entry.nationalTeam.name}
                  countryId={entry.nationalTeam.countryId}
                  startDate={entry.startDate}
                  endDate={entry.endDate}
                  href={`/national-teams/${entry.nationalTeam.id}`}
                />
              ))}
            </ul>
          </HistorySection>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default ManagerDetails;
