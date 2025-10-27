import ChatProvider from '../contexts/ChatContext';
import ModelSelectionProvider from '../contexts/ModelSelectionContext';
import ChatArea from './ChatArea';
import MessageInput from './MessageInput';
import WidgetHeader from './WidgetHeader';
import WidgetFooter from './WidgetFooter';
import { useWidgetCommunication } from '../hooks/useWidgetCommunication';
import '../styles/widget.css';

const WidgetLayout = () => {
  // Enable postMessage communication with parent window
  useWidgetCommunication();

  return (
    <ModelSelectionProvider>
      <ChatProvider>
        <div className="widget-container">
          <WidgetHeader />
          <ChatArea />
          <MessageInput />
          <WidgetFooter />
        </div>
      </ChatProvider>
    </ModelSelectionProvider>
  );
};

export default WidgetLayout;
