import ManagersList from '@/components/managers-page/components/ManagersList.tsx';
import { useManagers } from '@/hooks/entities/manager/useManagers.ts';
import FiltersSection from '@/shared-ui/FiltersSection.tsx';
import NameInput from '@/shared-ui/NameInput.tsx';
import PageHeader from '@/shared-ui/PageHeader.tsx';
import { ResultsSection } from '@/shared-ui/ResultsSection.tsx';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const searchSchema = z.object({
  name: z.string(),
});

type SeachForm = z.infer<typeof searchSchema>;

const Managers = () => {
  const { data: managers, isLoading, isError } = useManagers();

  const { register, watch, reset } = useForm<SeachForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
    },
  });

  const name = watch('name');

  const normalizedName = name.toLowerCase().trim();

  const filteredManagers = managers?.filter((m) =>
    m.name.toLocaleLowerCase().includes(normalizedName),
  );

  const hasFilters = name.trim() !== '';

  return (
    <div className='flex flex-col gap-8'>
      {/* Header */}
      <PageHeader pageTitle='Managers' />

      {/* Filters */}
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-1'
      >
        {/* Name */}
        <NameInput register={register} placeholderEntity='manager' />
      </FiltersSection>

      {/* Results */}
      <ResultsSection
        pageTitle='Managers'
        filteredArr={filteredManagers}
        isLoading={isLoading}
        isError={isError}
      >
        <ManagersList
          managers={filteredManagers}
          isLoading={isLoading}
          isError={isError}
        />
      </ResultsSection>
    </div>
  );
};

export default Managers;
