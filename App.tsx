import React, { useState, useEffect } from 'react';
import { ViewState, PatientRecord } from './types';
import { INITIAL_PATIENTS } from './constants';
import { DataTable } from './components/DataTable';
import { AnalysisPanel } from './components/AnalysisPanel';
import { DashboardPanel } from './components/DashboardPanel';
import { ReportsPanel } from './components/ReportsPanel';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  // App Data State - Initialized from LocalStorage
  const [patientData, setPatientData] = useState<PatientRecord[]>(() => {
    const savedData = localStorage.getItem('sistem_rs_data');
    return savedData ? JSON.parse(savedData) : INITIAL_PATIENTS;
  });
  
  // Notification State
  const [notification, setNotification] = useState<string | null>(null);

  // Persistence: Save to LocalStorage whenever patientData changes
  useEffect(() => {
    localStorage.setItem('sistem_rs_data', JSON.stringify(patientData));
  }, [patientData]);

  // Handle Dark Mode Class
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handlePatientUpdate = (newData: PatientRecord[]) => {
    setPatientData(newData);
  };
  
  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };
  
  // Navigation Item Component
  const NavItem = ({ view, label, icon }: { view: ViewState, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setViewState(view)}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl w-full transition-all duration-200 group relative overflow-hidden ${
        viewState === view 
          ? 'text-white shadow-lg' 
          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-200'
      }`}
    >
      {viewState === view && (
         <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-600"></div>
      )}
      <div className={`relative z-10 flex items-center gap-3 w-full`}>
        <div className={`${viewState === view ? 'text-white' : 'text-gray-400 dark:text-gray-500 group-hover:text-rose-500 dark:group-hover:text-rose-400'}`}>
            {icon}
        </div>
        <span className="font-medium tracking-wide text-sm">{label}</span>
        {viewState === view && <div className="ml-auto w-1.5 h-1.5 bg-white rounded-full"></div>}
      </div>
    </button>
  );

  return (
    <div className="min-h-screen flex bg-[#f8fafc] dark:bg-gray-900 font-sans overflow-hidden transition-colors duration-300">
      {/* Sidebar */}
      <aside 
        className={`bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col fixed h-full z-30 shadow-xl transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'w-72 translate-x-0' : 'w-72 -translate-x-full'
        }`}
      >
        <div className="p-8 pb-4 flex justify-between items-center">
            <div className="flex items-center gap-3 mb-1">
                <div className="bg-gradient-to-br from-red-500 to-rose-600 p-2 rounded-lg text-white shadow-md shadow-red-200 dark:shadow-none">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-800 dark:text-white">Sistem<span className="text-red-600 dark:text-red-400">RS</span></span>
            </div>
        </div>
        <div className="px-8 pb-2">
           <p className="text-xs text-gray-400 dark:text-gray-500 pl-1">Hospital Management System</p>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-6">
            <div className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-4">Menu Utama</div>
            
            <NavItem 
                view={ViewState.DASHBOARD} 
                label="Dashboard Utama" 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>} 
            />

            <NavItem 
                view={ViewState.DATA_PASIEN} 
                label="Data Pelayanan" 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} 
            />

            <NavItem 
                view={ViewState.REPORTS} 
                label="Laporan Lengkap" 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>} 
            />
            
            <NavItem 
                view={ViewState.ANALYTICS} 
                label="AI Analytics" 
                icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>} 
            />
        </nav>

        <div className="p-4 border-t border-gray-100 dark:border-gray-700">
            <div className="bg-gradient-to-br from-rose-50 to-red-50 dark:from-gray-700 dark:to-gray-800 p-4 rounded-2xl border border-rose-100 dark:border-gray-600 relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-2 -mr-2 w-12 h-12 bg-red-200 dark:bg-red-900 rounded-full opacity-50 blur-lg"></div>
                <div className="flex items-start gap-3 relative z-10">
                     <div className="bg-white dark:bg-gray-900 p-1.5 rounded-lg shadow-sm text-red-500 dark:text-red-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                        </svg>
                     </div>
                     <div>
                        <p className="text-xs text-red-900 dark:text-gray-100 font-bold mb-0.5">Auto-Save On</p>
                        <p className="text-[10px] text-red-600 dark:text-gray-400 leading-tight">Data tersimpan di browser Anda secara lokal.</p>
                     </div>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={`flex-1 h-screen overflow-hidden flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen ? 'ml-72' : 'ml-0'
        }`}
      >
        <div className="p-8 h-full flex flex-col relative">
            {/* Notification Toast */}
            {notification && (
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in-down">
                    <div className="bg-gray-800 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full shadow-xl flex items-center gap-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-400 dark:text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm font-medium">{notification}</span>
                    </div>
                </div>
            )}

            {/* Top Bar with Toggles */}
            <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 transition-colors shadow-sm"
                        title={isSidebarOpen ? "Tutup Menu" : "Buka Menu"}
                    >
                        {isSidebarOpen ? (
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                    {!isSidebarOpen && (
                        <div className="flex items-center gap-2 text-red-600 animate-fade-in">
                             <div className="bg-gradient-to-br from-red-500 to-rose-600 p-1.5 rounded-lg text-white shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-800 dark:text-white">Sistem<span className="text-red-500 dark:text-red-400">RS</span></span>
                        </div>
                    )}
                </div>

                {/* Dark Mode Toggle */}
                <button
                    onClick={() => setIsDarkMode(!isDarkMode)}
                    className="p-2 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
                    title="Ganti Tema"
                >
                    {isDarkMode ? (
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                        </svg>
                    )}
                </button>
            </div>

            {/* View Content */}
            <div className="flex-1 overflow-hidden">
                {viewState === ViewState.DASHBOARD && (
                    <div className="h-full animate-fade-in">
                        <DashboardPanel data={{ patients: patientData }} isDarkMode={isDarkMode} />
                    </div>
                )}

                {viewState === ViewState.DATA_PASIEN && (
                    <div className="h-full flex flex-col animate-fade-in overflow-hidden">
                        <DataTable 
                            title="Data Pelayanan Pasien"
                            description="Kelola data pendaftaran dan status pasien IGD & Rawat Jalan."
                            data={patientData} 
                            onUpdate={handlePatientUpdate}
                            onNotification={showNotification}
                            columns={[
                                { key: 'tanggal', label: 'TANGGAL' },
                                { key: 'noKib', label: 'NO. RM' },
                                { key: 'namaPasien', label: 'NAMA PASIEN' },
                                { key: 'prioritas', label: 'PRIORITAS' },
                                { key: 'jamDatang', label: 'DTG' },
                                { key: 'jamDokter', label: 'DR' },
                                { key: 'dpjp', label: 'DPJP' },
                                { key: 'dokterSpesialis', label: 'SPESIALIS' },
                                { key: 'ket', label: 'STATUS' },
                            ]}
                        />
                    </div>
                )}

                {viewState === ViewState.REPORTS && (
                    <div className="h-full flex flex-col animate-fade-in overflow-hidden">
                        <ReportsPanel data={{ patients: patientData }} isDarkMode={isDarkMode} />
                    </div>
                )}

                {viewState === ViewState.ANALYTICS && (
                    <div className="h-full animate-fade-in">
                        <AnalysisPanel 
                            data={{ patients: patientData }} 
                            isDarkMode={isDarkMode}
                        />
                    </div>
                )}
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;