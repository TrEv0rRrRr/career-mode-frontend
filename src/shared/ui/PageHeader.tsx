interface PageHeaderProps {
  pageTitle: string;
}

const PageHeader = ({ pageTitle }: PageHeaderProps) => {
  return (
    <div>
      <h1 className='text-2xl font-semibold'>{pageTitle}</h1>
      <p className='mt-1 text-sm text-muted'>
        Browse and search through all available {pageTitle.toLowerCase()}.
      </p>
    </div>
  );
};

export default PageHeader;
