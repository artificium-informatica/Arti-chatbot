import Header from './components/Header';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';
import SocialBar from './components/SocialBar';
import Footer from './components/Footer';
import ChatProvider from './contexts/ChatContext';
import ModelSelectionProvider from './contexts/ModelSelectionContext';
import './App.css';

function App() {
  return (
    <ModelSelectionProvider>
      <ChatProvider>
        <div className="app">
          <Header />
          <ChatArea />
          <MessageInput />
          <SocialBar />
          <Footer />
        </div>
      </ChatProvider>
    </ModelSelectionProvider>
  );
}

export default App;
