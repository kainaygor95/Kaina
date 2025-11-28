import React, { useState } from 'react';
import { UploadCloud, FileSpreadsheet, CheckCircle, AlertCircle, RefreshCw, Link as LinkIcon, FileUp } from 'lucide-react';

export const DataImport: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'upload' | 'sheets'>('upload');
  const [sheetUrl, setSheetUrl] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [autoSync, setAutoSync] = useState(true);

  // File Upload State
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');

  const handleSync = () => {
    if (!sheetUrl) return;
    setIsSyncing(true);
    setSyncStatus('idle');
    
    // Simulate API Call
    setTimeout(() => {
      setIsSyncing(false);
      setSyncStatus('success');
    }, 2000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setUploadStatus('idle');
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    setUploadStatus('uploading');
    
    // Simulate Upload
    setTimeout(() => {
        setUploadStatus('success');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Importação de Dados</h2>
        <p className="text-slate-500">Atualize sua base de motoristas e veículos via planilha</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 bg-slate-100 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('upload')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'upload' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Upload de Arquivo
        </button>
        <button
          onClick={() => setActiveTab('sheets')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
            activeTab === 'sheets' 
              ? 'bg-white text-green-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Google Sheets
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[400px]">
        
        {/* TAB: FILE UPLOAD */}
        {activeTab === 'upload' && (
          <div className="max-w-2xl mx-auto animate-fade-in">
             <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                    <FileUp size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Carregar Planilha Local</h3>
                <p className="text-sm text-slate-500">Suporta arquivos .CSV, .XLSX e .XLS</p>
            </div>

            <div 
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
                    dragActive ? 'border-blue-500 bg-blue-50' : 'border-slate-300 hover:border-slate-400 bg-slate-50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input 
                    type="file" 
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    onChange={handleChange}
                    accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                />
                
                {!selectedFile ? (
                    <div className="pointer-events-none">
                        <UploadCloud className="mx-auto h-12 w-12 text-slate-400" />
                        <p className="mt-2 text-sm font-medium text-slate-700">
                            Arraste e solte seu arquivo aqui
                        </p>
                        <p className="text-xs text-slate-500 mt-1">ou clique para selecionar</p>
                    </div>
                ) : (
                    <div className="pointer-events-none">
                        <FileSpreadsheet className="mx-auto h-12 w-12 text-green-500" />
                        <p className="mt-2 text-sm font-medium text-slate-700">
                            {selectedFile.name}
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                            {(selectedFile.size / 1024).toFixed(2)} KB
                        </p>
                    </div>
                )}
            </div>

            <div className="mt-6 flex justify-end">
                <button 
                    disabled={!selectedFile || uploadStatus === 'uploading' || uploadStatus === 'success'}
                    onClick={handleUpload}
                    className="bg-blue-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                    {uploadStatus === 'uploading' ? (
                        <>
                            <RefreshCw className="animate-spin" size={18} /> Processando...
                        </>
                    ) : uploadStatus === 'success' ? (
                        <>
                            <CheckCircle size={18} /> Importado com Sucesso
                        </>
                    ) : (
                        'Importar Dados'
                    )}
                </button>
            </div>
            
            {uploadStatus === 'success' && (
                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                    <CheckCircle className="text-green-600 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-sm font-semibold text-green-800">Sucesso!</h4>
                        <p className="text-sm text-green-700">Os dados foram importados e a base de motoristas foi atualizada.</p>
                    </div>
                </div>
            )}
          </div>
        )}

        {/* TAB: GOOGLE SHEETS */}
        {activeTab === 'sheets' && (
           <div className="max-w-2xl mx-auto animate-fade-in">
             <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                    <LinkIcon size={24} />
                </div>
                <h3 className="text-lg font-semibold text-slate-800">Vincular Google Sheets</h3>
                <p className="text-sm text-slate-500">Sincronize automaticamente os dados da sua planilha online</p>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">URL da Planilha (Pública ou Compartilhada)</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FileSpreadsheet size={18} className="text-slate-400" />
                        </div>
                        <input
                            type="text"
                            value={sheetUrl}
                            onChange={(e) => setSheetUrl(e.target.value)}
                            placeholder="https://docs.google.com/spreadsheets/d/..."
                            className="pl-10 w-full p-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-slate-50"
                        />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Certifique-se que a planilha segue o modelo padrão da Base44.</p>
                </div>

                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex items-center gap-3">
                        <RefreshCw size={20} className="text-slate-500" />
                        <div>
                            <p className="text-sm font-medium text-slate-700">Sincronização Automática</p>
                            <p className="text-xs text-slate-500">Atualizar dados a cada 24 horas</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => setAutoSync(!autoSync)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoSync ? 'bg-green-500' : 'bg-slate-300'}`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoSync ? 'translate-x-6' : 'translate-x-1'}`} />
                    </button>
                </div>

                <div className="pt-4 flex justify-end">
                    <button 
                        onClick={handleSync}
                        disabled={!sheetUrl || isSyncing}
                        className="bg-green-600 disabled:opacity-50 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                    >
                        {isSyncing ? (
                             <>
                             <RefreshCw className="animate-spin" size={18} /> Sincronizando...
                         </>
                        ) : (
                            'Sincronizar Agora'
                        )}
                    </button>
                </div>

                {syncStatus === 'success' && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                        <CheckCircle className="text-green-600 mt-0.5" size={20} />
                        <div>
                            <h4 className="text-sm font-semibold text-green-800">Sincronização Concluída</h4>
                            <p className="text-sm text-green-700">5 novos motoristas e 2 atualizações de frota foram processados.</p>
                        </div>
                    </div>
                )}
            </div>
           </div>
        )}

      </div>
    </div>
  );
};