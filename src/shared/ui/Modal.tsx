import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
  if (!isOpen) return null;

  return createPortal(
    <div
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4'
      onClick={onClose}
    >
      <div
        role='dialog'
        aria-modal='true'
        aria-label='Confirmation'
        onClick={(event) => event.stopPropagation()}
        className='w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-xl'
      >
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
