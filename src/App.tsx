import Header from './components/Header';
import ChatArea from './components/ChatArea';
import MessageInput from './components/MessageInput';
import Footer from './components/Footer';
import ChatProvider from './contexts/ChatContext';
import './App.css';

function App() {
  return (
    <ChatProvider>
      <div className="app">
        <Header />
        <ChatArea />
        <MessageInput />
        <Footer />
      </div>
    </ChatProvider>
  );
}

export default App;
