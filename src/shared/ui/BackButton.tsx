import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';

const BackButton = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <button
      type='button'
      onClick={handleBack}
      className='flex gap-2 cursor-pointer items-center'
    >
      <ArrowLeft size={18} />
      Back
    </button>
  );
};

export default BackButton;
