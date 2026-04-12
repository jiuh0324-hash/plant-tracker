import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { AddPlantPage } from './pages/AddPlantPage';
import { DetailPage } from './pages/DetailPage';
import { TestPage } from './pages/TestPage';
import { LanguageProvider } from './utils/language';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const navigate = (page, id = null) => {
    setCurrentPage(page);
    setSelectedPlantId(id);
  };

  const refresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  // Simple router
  return (
    <LanguageProvider>
      <InnerApp />
    </LanguageProvider>
  );
}

function InnerApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const navigate = (page, id = null) => {
    setCurrentPage(page);
    setSelectedPlantId(id);
  };

  const refresh = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  switch (currentPage) {
    case 'home':
      return <HomePage key={refreshTrigger} onNavigate={navigate} />;
    
    case 'add':
      return (
        <AddPlantPage 
          onNavigate={navigate} 
          onSuccess={() => {
            refresh();
            navigate('home');
          }} 
        />
      );
    
    case 'detail':
      return (
        <DetailPage 
          plantId={selectedPlantId}
          onNavigate={navigate}
          onUpdate={refresh}
        />
      );
    
    case 'test':
      return <TestPage onNavigate={navigate} />;
    
    default:
      return <HomePage onNavigate={navigate} />;
  }
}

export default App
