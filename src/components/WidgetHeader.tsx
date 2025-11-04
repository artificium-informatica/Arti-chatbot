import { IoRemove } from 'react-icons/io5';
import '../styles/widget.css';

const name = import.meta.env.VITE_CHATBOT_NAME || 'Arti';
const chatbotName = name + " Virtual Assistant"
const WidgetHeader = () => {
  const handleMinimize = () => {
    // Notify parent window to close widget
    if (window.parent !== window) {
      // Prefer explicit origin from env, then referrer, otherwise log and skip
      const envOrigin = import.meta.env.VITE_PARENT_ORIGIN;
      let targetOrigin: string | undefined;
      if (envOrigin) {
        targetOrigin = envOrigin;
      } else if (document.referrer) {
        try {
          targetOrigin = new URL(document.referrer).origin;
        } catch (e) {
          console.warn('WidgetHeader: Unable to parse document.referrer for postMessage origin.', e);
        }
      }
      if (targetOrigin) {
        window.parent.postMessage(
          {
            type: 'widget-minimize'
          },
          targetOrigin
        );
      } else {
        console.warn(
          'WidgetHeader: Unable to determine parent window origin for postMessage. Message not sent. ' +
          'Set VITE_PARENT_ORIGIN in environment for secure communication.'
        );
      }
    }
  };

  return (
    <div className="widget-header">
      <div className="widget-header-title">
        {/* <span className="widget-header-icon">💬</span> */}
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
