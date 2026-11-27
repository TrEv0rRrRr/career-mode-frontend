import ClubsList from '@/components/clubs-page/components/ClubsList';

const Clubs = () => {
  return (
    <div className='flex flex-col gap-4'>
      <h2 className='text-2xl font-semibold'>All Clubs</h2>
      <ClubsList />
    </div>
  );
};

export default Clubs;
