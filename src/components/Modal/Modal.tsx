import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styled from './Modal.module.css';

interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
}

export default function Modal({ children, onClose }: ModalProps) {
  useEffect(() => {
    const handleEscapeClose = (evt: KeyboardEvent) => {
      if (evt.code === 'Escape') {
        onClose();
      }
    };

    // Забороняємо скролінг body
    document.body.style.overflow = 'hidden';

    document.addEventListener('keydown', handleEscapeClose);

    return () => {
      // Відновлюємо скролінг body при закритті
      document.body.style.overflow = 'unset';
      document.removeEventListener('keydown', handleEscapeClose);
    };
  }, [onClose]);

  const handleBackdropClick = (evt: React.MouseEvent) => {
    if (evt.target === evt.currentTarget) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={styled.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={handleBackdropClick}
    >
      <div className={styled.modal}>
        <button
          className={styled.closeButton}
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
}
