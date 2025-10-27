import '../styles/widget.css';

const companyName = import.meta.env.VITE_COMPANY_NAME || 'Artificium Informatica';
const companyWebsite = import.meta.env.VITE_COMPANY_WEBSITE || 'https://artificiuminformatica.pl';

const WidgetFooter = () => {
  return (
    <div className="widget-footer">
      <p className="widget-footer-text">
        Powered by{' '}
        <a
          href={companyWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="widget-footer-link"
        >
          {companyName}
        </a>
      </p>
    </div>
  );
};

export default WidgetFooter;
