import React, { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import './LegalInfoModal.css';

interface LegalInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  filePath: string; // e.g. '/legal_info_pl.md' or '/legal_info_en.md'
  locale?: 'pl' | 'en';
}

const LegalInfoModal: React.FC<LegalInfoModalProps> = ({ isOpen, onClose, filePath, locale = 'pl' }) => {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const loadLegalInfo = async () => {
        setIsLoading(true);
        try {
          const response = await fetch(filePath);
          if (!response.ok) throw new Error(`Failed to load file: ${filePath}`);
          const text = await response.text();
          setContent(text);
        } catch (error) {
          console.error('Failed to load legal info:', error);
          if (locale === 'en') {
            setContent('# Error\n\nFailed to load legal information.');
          } else {
            setContent('# Błąd\n\nNie udało się załadować informacji prawnych.');
          }
        } finally {
          setIsLoading(false);
        }
      };

      loadLegalInfo();
    }
  }, [isOpen, filePath, locale]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="legal-modal-backdrop" onClick={handleBackdropClick}>
      <div className="legal-modal-content">
        <button className="legal-modal-close" onClick={onClose} aria-label={locale === 'en' ? 'Close' : 'Zamknij'}>
          ✕
        </button>
        <div className="legal-modal-body">
          {isLoading ? (
            <div className="legal-modal-loading">{locale === 'en' ? 'Loading...' : 'Ładowanie...'}</div>
          ) : (
            <ReactMarkdown>{content}</ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalInfoModal;
