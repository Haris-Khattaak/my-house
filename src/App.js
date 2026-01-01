import React, { useState } from 'react';
import HomePage from './pages/HomePage';
import DetailsPage from './pages/DetailsPage';
import './main.css';

function App() {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [currentPage, setCurrentPage] = useState('home');

  const handlePropertyClick = (property) => {
    setSelectedProperty(property);
    setCurrentPage('details');
  };

  const handleBackClick = () => {
    setSelectedProperty(null);
    setCurrentPage('home');
  };

  return (
    <div className="App">
      {currentPage === 'home' ? (
        <HomePage onPropertyClick={handlePropertyClick} />
      ) : (
        <DetailsPage property={selectedProperty} onBack={handleBackClick} />
      )}
    </div>
  );
}

export default App;