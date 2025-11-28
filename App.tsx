import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { DriverList } from './components/DriverList';
import { FleetList } from './components/FleetList';
import { DataImport } from './components/DataImport';
import { MOCK_DRIVERS, MOCK_VEHICLES } from './constants';
import { Driver, Vehicle } from './types';

function App() {
  // In a real app, these would come from an API via useEffect/React Query
  const [drivers, setDrivers] = useState<Driver[]>(MOCK_DRIVERS);
  const [vehicles, setVehicles] = useState<Vehicle[]>(MOCK_VEHICLES);

  return (
    <HashRouter>
      <div className="flex min-h-screen bg-[#f8fafc]">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex-1 ml-64">
          {/* Top Bar placeholder if needed, currently merged into page headers */}
          <main className="p-8 max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Dashboard drivers={drivers} vehicles={vehicles} />} />
              <Route path="/drivers" element={<DriverList drivers={drivers} />} />
              <Route path="/fleet" element={<FleetList vehicles={vehicles} drivers={drivers} />} />
              <Route path="/import" element={<DataImport />} />
            </Routes>
          </main>
        </div>
      </div>
    </HashRouter>
  );
}

export default App;