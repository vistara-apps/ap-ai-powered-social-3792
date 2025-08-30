import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import { DataProvider } from './context/DataContext';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  return (
    <DataProvider>
      <div className="min-h-screen bg-dark-bg text-white flex">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
        <main className="flex-1 ml-64">
          <Dashboard />
        </main>
      </div>
    </DataProvider>
  );
}

export default App;