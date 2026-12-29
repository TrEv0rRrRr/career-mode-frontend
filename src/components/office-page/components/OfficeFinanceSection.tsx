import OfficePanel from '../shared/OfficePanel.tsx';
import { Coins } from 'lucide-react';

const OfficeFinanceSection = () => (
  <OfficePanel
    titleId='finance-heading'
    eyebrow='Club finances'
    title='Financial outlook'
    Icon={Coins}
  >
    <p className='mt-4 text-sm leading-6 text-muted'>
      Budget, wages, and future projections will appear here once the finance
      data service is available.
    </p>
    <span className='mt-4 inline-flex rounded-full bg-elevated px-3 py-1 text-xs font-semibold text-muted'>
      Coming soon
    </span>
  </OfficePanel>
);

export default OfficeFinanceSection;
