// src/App.tsx (widget-only version)
import { Routes, Route } from 'react-router-dom';
import WidgetLayout from './components/WidgetLayout';
import './App.css';

function App() {
  return (
    <Routes>
      {/* Widget route: iframe content for embeddable widget */}
      <Route path="/widget" element={<WidgetLayout />} />
      
      {/* Fallback: redirect to widget */}
      <Route path="*" element={<WidgetLayout />} />
    </Routes>
  );
}

export default App;
