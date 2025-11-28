import React, { useState } from 'react';
import { Vehicle, VehicleStatus, Driver, getChecklistStatusColor, getChecklistLabel } from '../types';
import { Search, Plus, Calendar, AlertCircle } from 'lucide-react';

interface FleetListProps {
  vehicles: Vehicle[];
  drivers: Driver[]; // Needed for linking name display
}

export const FleetList: React.FC<FleetListProps> = ({ vehicles, drivers }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const getDriverName = (id?: string) => {
    if (!id) return null;
    return drivers.find(d => d.id === id)?.name || 'Desconhecido';
  };

  const filteredVehicles = vehicles.filter(v => 
    v.plate.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestão de Frota</h2>
          <p className="text-slate-500">Controle de veículos e checklists</p>
        </div>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors">
            <Plus size={18} /> Novo Veículo
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search size={18} className="text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Buscar placa..."
          className="pl-10 w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredVehicles.map(vehicle => {
            const checklistColorClass = getChecklistStatusColor(vehicle.nextChecklist);
            const checklistLabel = getChecklistLabel(vehicle.nextChecklist);
            
            return (
                <div key={vehicle.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    
                    {/* Left Info */}
                    <div className="flex items-start gap-4">
                        <div className="h-12 w-12 bg-slate-100 rounded-lg flex items-center justify-center font-bold text-slate-700 font-mono text-lg border border-slate-300">
                            {vehicle.plate.split('-')[0]}
                            <br/>
                            {vehicle.plate.split('-')[1]}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-slate-800 text-lg">{vehicle.plate}</h3>
                                <span className="px-2 py-0.5 text-xs rounded bg-slate-100 text-slate-600 border border-slate-200">{vehicle.base}</span>
                            </div>
                            <div className="mt-1 flex flex-wrap gap-2">
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full border flex items-center gap-1 ${
                                    vehicle.status === VehicleStatus.RUNNING 
                                        ? 'bg-green-100 text-green-700 border-green-200'
                                        : 'bg-red-100 text-red-700 border-red-200'
                                }`}>
                                    <div className={`w-2 h-2 rounded-full ${vehicle.status === VehicleStatus.RUNNING ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    {vehicle.status}
                                </span>
                                {vehicle.linkedDriverId && (
                                    <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                                        Motorista: {getDriverName(vehicle.linkedDriverId)}
                                    </span>
                                )}
                            </div>
                            {vehicle.status === VehicleStatus.STOPPED && (
                                <p className="text-xs text-red-600 mt-2 font-medium bg-red-50 p-1 rounded inline-block">
                                    Motivo: {vehicle.stopJustification}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Middle Info - Dates */}
                    <div className="flex flex-col gap-1 text-sm text-slate-600 min-w-[200px]">
                        <div className="flex justify-between">
                            <span>Último Checklist:</span>
                            <span className="font-medium text-slate-800">{new Date(vehicle.lastChecklist).toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                            <span>Próximo Checklist:</span>
                            <span className={`px-2 py-0.5 rounded text-xs font-bold border ${checklistColorClass}`}>
                                {checklistLabel} ({new Date(vehicle.nextChecklist).toLocaleDateString()})
                            </span>
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 border-t md:border-t-0 pt-4 md:pt-0">
                        <button className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors" title="Ver Histórico">
                            <Calendar size={20} />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-orange-600 hover:bg-orange-50 rounded transition-colors" title="Reportar Problema">
                            <AlertCircle size={20} />
                        </button>
                        <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-medium rounded-lg transition-colors">
                            Editar
                        </button>
                    </div>

                </div>
            );
        })}
      </div>
    </div>
  );
};