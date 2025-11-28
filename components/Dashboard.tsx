import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Users, Truck, AlertTriangle, PlayCircle, StopCircle, Sparkles, Filter } from 'lucide-react';
import { Driver, Vehicle, DashboardMetrics, getChecklistLabel, BaseLocation, DriverStatus, VehicleStatus } from '../types';
import { analyzeFleetHealth } from '../services/geminiService';

interface DashboardProps {
  drivers: Driver[];
  vehicles: Vehicle[];
}

export const Dashboard: React.FC<DashboardProps> = ({ drivers, vehicles }) => {
  const [filterBase, setFilterBase] = useState<string>('ALL');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [loadingAi, setLoadingAi] = useState(false);

  // Filter Logic
  const filteredVehicles = useMemo(() => 
    filterBase === 'ALL' ? vehicles : vehicles.filter(v => v.base === filterBase),
  [vehicles, filterBase]);

  const filteredDrivers = useMemo(() => 
    filterBase === 'ALL' ? drivers : drivers.filter(d => d.base === filterBase),
  [drivers, filterBase]);

  // Metrics Calculation
  const metrics: DashboardMetrics = useMemo(() => {
    const activeDrivers = filteredDrivers.filter(d => d.status === DriverStatus.ACTIVE).length;
    const churnDrivers = filteredDrivers.filter(d => d.status === DriverStatus.CHURN).length;
    
    const runningFleet = filteredVehicles.filter(v => v.status === VehicleStatus.RUNNING).length;
    const stoppedFleet = filteredVehicles.filter(v => v.status === VehicleStatus.STOPPED).length;
    const totalFleet = filteredVehicles.length;
    
    // Utilization Formula: (Running / Total Active Fleet (which implies total fleet in this context)) * 100
    const utilizationRate = totalFleet > 0 ? (runningFleet / totalFleet) * 100 : 0;

    const checklistAlerts = filteredVehicles.reduce((acc, v) => {
      const label = getChecklistLabel(v.nextChecklist);
      if (label === 'Vencido') acc.expired++;
      else if (label === 'A Vencer') acc.warning++;
      else acc.ok++;
      return acc;
    }, { expired: 0, warning: 0, ok: 0 });

    return {
      totalDrivers: filteredDrivers.length,
      activeDrivers,
      churnDrivers,
      totalFleet,
      runningFleet,
      stoppedFleet,
      utilizationRate,
      checklistAlerts
    };
  }, [filteredDrivers, filteredVehicles]);

  // AI Handler
  const handleAiAnalysis = async () => {
    setLoadingAi(true);
    setAiAnalysis('');
    const result = await analyzeFleetHealth(metrics, filteredVehicles, filteredDrivers);
    setAiAnalysis(result);
    setLoadingAi(false);
  };

  // Chart Data
  const fleetStatusData = [
    { name: 'Rodando', value: metrics.runningFleet, color: '#22c55e' },
    { name: 'Parado', value: metrics.stoppedFleet, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800">Dashboard Operacional</h2>
            <p className="text-slate-500">Visão geral da frota em tempo real</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-3 py-2 shadow-sm">
            <Filter size={18} className="text-slate-400 mr-2" />
            <select 
                value={filterBase} 
                onChange={(e) => setFilterBase(e.target.value)}
                className="bg-transparent text-sm font-medium text-slate-700 outline-none"
            >
                <option value="ALL">Todas as Bases</option>
                <option value={BaseLocation.SSP3}>{BaseLocation.SSP3}</option>
                <option value={BaseLocation.SSP22}>{BaseLocation.SSP22}</option>
                <option value={BaseLocation.SSP15}>{BaseLocation.SSP15}</option>
            </select>
          </div>

          <button 
            onClick={handleAiAnalysis}
            disabled={loadingAi}
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors disabled:opacity-50"
          >
            <Sparkles size={18} />
            {loadingAi ? 'Analisando...' : 'Base44 IA Analysis'}
          </button>
        </div>
      </div>

      {/* AI Analysis Result */}
      {aiAnalysis && (
        <div className="bg-purple-50 border border-purple-100 p-6 rounded-xl animate-fade-in">
          <h3 className="text-lg font-semibold text-purple-900 mb-2 flex items-center gap-2">
            <Sparkles size={20} /> Insights da IA
          </h3>
          <p className="text-purple-800 whitespace-pre-line leading-relaxed">{aiAnalysis}</p>
        </div>
      )}

      {/* KPI Cards Row 1: Drivers & Fleet Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg text-blue-600">
                <Users size={24} />
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Motoristas Ativos</p>
                <h4 className="text-2xl font-bold text-slate-800">{metrics.activeDrivers}</h4>
                <span className="text-xs text-red-500 font-medium">{metrics.churnDrivers} Churn</span>
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-indigo-100 rounded-lg text-indigo-600">
                <Truck size={24} />
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Frotas Ativas</p>
                <h4 className="text-2xl font-bold text-slate-800">{metrics.totalFleet}</h4>
                <div className="flex gap-2 text-xs mt-1">
                    <span className="text-green-600 font-medium flex items-center"><PlayCircle size={10} className="mr-1"/>{metrics.runningFleet}</span>
                    <span className="text-red-500 font-medium flex items-center"><StopCircle size={10} className="mr-1"/>{metrics.stoppedFleet}</span>
                </div>
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className="p-3 bg-emerald-100 rounded-lg text-emerald-600">
                <div className="font-bold text-lg">%</div>
            </div>
            <div>
                <p className="text-sm text-slate-500 font-medium">Utilização da Frota</p>
                <h4 className="text-2xl font-bold text-slate-800">{metrics.utilizationRate.toFixed(1)}%</h4>
                <span className="text-xs text-slate-400">Target: 95%</span>
            </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col justify-center">
            <p className="text-sm text-slate-500 font-medium mb-2 flex items-center gap-2">
                <AlertTriangle size={16} className="text-orange-500"/> Checklists
            </p>
            <div className="flex justify-between items-end">
                <div className="text-center">
                    <div className="text-xl font-bold text-red-600">{metrics.checklistAlerts.expired}</div>
                    <div className="text-[10px] text-red-600 uppercase font-bold">Vencidos</div>
                </div>
                <div className="text-center border-l border-slate-200 pl-4">
                    <div className="text-xl font-bold text-yellow-600">{metrics.checklistAlerts.warning}</div>
                    <div className="text-[10px] text-yellow-600 uppercase font-bold">5 Dias</div>
                </div>
                <div className="text-center border-l border-slate-200 pl-4">
                    <div className="text-xl font-bold text-green-600">{metrics.checklistAlerts.ok}</div>
                    <div className="text-[10px] text-green-600 uppercase font-bold">Em Dia</div>
                </div>
            </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Status Operacional</h3>
            <div className="h-64 flex justify-center items-center">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={fleetStatusData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {fleetStatusData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <RechartsTooltip />
                    </PieChart>
                </ResponsiveContainer>
                {/* Custom Legend */}
                <div className="flex flex-col gap-3 ml-4">
                    {fleetStatusData.map((item) => (
                         <div key={item.name} className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-sm font-medium text-slate-600">{item.name}: {item.value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Utilization Bar */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Metas de Utilização</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={[{ name: 'Frota Atual', active: metrics.utilizationRate, target: 100 }]}
                        layout="vertical"
                        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" domain={[0, 100]} />
                        <YAxis type="category" dataKey="name" hide />
                        <RechartsTooltip />
                        <Bar dataKey="active" name="Utilização %" fill="#3b82f6" barSize={40} radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
                <div className="text-center mt-4">
                    <p className="text-sm text-slate-500">
                        {metrics.runningFleet} veículos rodando de {metrics.totalFleet} disponíveis.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};