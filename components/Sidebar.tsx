import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, Truck, Settings, FileText, Database, UploadCloud } from 'lucide-react';

export const Sidebar: React.FC = () => {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-md'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <div className="w-64 bg-white h-screen border-r border-slate-200 flex flex-col fixed left-0 top-0 z-10">
      <div className="p-6 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-blue-900 tracking-tight">GESTÃO FROTA</h1>
        <p className="text-xs text-slate-500 font-medium tracking-wide mt-1">SISTEMA BASE44</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/" className={navClass}>
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </NavLink>
        <NavLink to="/drivers" className={navClass}>
          <Users size={20} />
          <span className="font-medium">Motoristas</span>
        </NavLink>
        <NavLink to="/fleet" className={navClass}>
          <Truck size={20} />
          <span className="font-medium">Frota</span>
        </NavLink>
        
        <div className="pt-4 mt-4 border-t border-slate-100">
            <p className="px-4 text-xs font-semibold text-slate-400 mb-2 uppercase">Dados</p>
            <NavLink to="/import" className={navClass}>
                <UploadCloud size={20} />
                <span className="font-medium">Importar Dados</span>
            </NavLink>
            <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-lg w-full text-left">
                <FileText size={20} />
                <span className="font-medium">Relatórios</span>
            </button>
        </div>

        <div className="pt-2">
            <button className="flex items-center gap-3 px-4 py-3 text-slate-600 hover:bg-slate-100 rounded-lg w-full text-left">
                <Settings size={20} />
                <span className="font-medium">Configurações</span>
            </button>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
                AD
            </div>
            <div>
                <p className="text-sm font-semibold text-slate-700">Admin User</p>
                <p className="text-xs text-slate-500">Gestor de Frota</p>
            </div>
        </div>
      </div>
    </div>
  );
};