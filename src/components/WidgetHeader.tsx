import { IoRemove } from 'react-icons/io5';
import '../styles/widget.css';

const chatbotName = import.meta.env.VITE_CHATBOT_NAME || 'Arti';

const WidgetHeader = () => {
  const handleMinimize = () => {
    // Notify parent window to close widget
    if (window.parent !== window) {
      // Get the origin from the referrer or use wildcard only if unavoidable
      // In production, this should be configured via environment variable
      const targetOrigin = document.referrer 
        ? new URL(document.referrer).origin 
        : '*'; // Fallback to wildcard if referrer not available
      
      window.parent.postMessage(
        {
          type: 'widget-minimize'
        },
        targetOrigin
      );
    }
  };

  return (
    <div className="widget-header">
      <div className="widget-header-title">
        <span className="widget-header-icon">💬</span>
        <span className="widget-header-name">{chatbotName}</span>
      </div>
      <button
        className="widget-minimize-btn"
        onClick={handleMinimize}
        aria-label="Minimize chat"
        title="Minimize"
      >
        <IoRemove />
      </button>
    </div>
  );
};

export default WidgetHeader;
