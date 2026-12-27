import type { Competition } from '@/entities/competitions/competition.ts';
import { getCompetitionFormatLabel } from '@/helpers/getCompetitionFormatLabel.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

interface CompetitionElementProps {
  competition: Competition;
}

const CompetitionElement = ({ competition }: CompetitionElementProps) => {
  const { data: countriesData } = useCountries();

  const { data: competitionImgs } = useImages(ImageEntityType.COMPETITIONS);

  const competitionImg = getEntityImage(competitionImgs, competition.id);

  const countries = new Map<number, string>(
    countriesData?.map((c) => [c.id, c.name]),
  );

  const competitionFormat = getCompetitionFormatLabel(competition.format);

  const placeholderImg = '/src/images/placeholders/competition.png';

  return (
    <Link to={`/competitions/${competition.id}`}>
      <div
        key={competition.id}
        className='group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/40 hover:bg-card-hover'
      >
        {/* Competition logo */}
        <div className='flex size-20 shrink-0 items-center justify-center rounded-lg bg-background p-3'>
          <img
            src={competitionImg?.url ?? placeholderImg}
            alt={`${competition.name} logo`}
            className='size-full object-contain transition-transform duration-200 group-hover:scale-105'
          />
        </div>

        {/* Competition information */}
        <div className='flex min-w-0 flex-1 flex-col gap-2'>
          <span className='truncate font-semibold text-foreground'>
            {competition.name}
          </span>

          <div className='flex flex-wrap items-center gap-x-1 gap-y-1 text-sm text-muted'>
            <span>
              {competition.countryId ? (
                <div className='flex gap-1 items-center'>
                  <span>{countries.get(competition.countryId)}</span>
                  <span className='size-1 rounded-full bg-border' />
                </div>
              ) : (
                competition.confederation && (
                  <div className='flex gap-1 items-center'>
                    <span>{competition.confederation}</span>
                    <span className='size-1 rounded-full bg-border' />
                  </div>
                )
              )}
            </span>

            <span>{competitionFormat}</span>
          </div>
        </div>

        <ChevronRight
          size={18}
          className='shrink-0 text-muted opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100'
        />
      </div>
    </Link>
  );
};

export default CompetitionElement;
