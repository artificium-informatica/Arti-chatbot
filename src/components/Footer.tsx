import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-text">
          Powered by{' '}
          <a
            href="https://www.linkedin.com/company/artificium-informatica"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Artificium Informatica
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;