import ErrorPage from '@/shared/components/ErrorPage.tsx';

const NotFound = () => {
  return (
    <ErrorPage
      statusCode={404}
      title='Page not found'
      description='The page you are looking for does not exist or was moved.'
    />
  );
};

export default NotFound;
