import { useState, useEffect, useCallback } from 'react';
import './index.css';
import api, { TOKEN_STORAGE_KEY, logoutUser } from './services/api';
import StatusCard from './components/StatusCard';
import LightControlCard from './components/LightControlCard';
import LoginForm from './components/LoginForm';
function App() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(localStorage.getItem(TOKEN_STORAGE_KEY)),
  );
  const [sensors, setSensors] = useState([]);
  const [light, setLight] = useState({ isOn: false, brightness: 80 });
  const [loading, setLoading] = useState(false);
  const [toggling, setToggling] = useState(false);
  // 1. Deteksi Status Jaringan Real-Time (Modul 4)
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    const handleUnauthorized = () => setIsAuthenticated(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('auth:unauthorized', handleUnauthorized);
    };
  }, []);
  // 2. Penarikan Data Sensor & Lampu dari BFF NestJS (Modul 6 & 7)
  const fetchDashboardData = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const [sensorRes, lightRes] = await Promise.all([
        api.get('/sensor/web/analytics'),
        api.get('/light-control/web'),
      ]);
      setSensors(
        Array.isArray(sensorRes.data) ? sensorRes.data : [sensorRes.data],
      );
      setLight(lightRes.data);
    } catch (error) {
      console.error('Gagal mengambil data dari BFF NestJS:', error);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);
  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);
  // 3. Aksi Toggle Lampu ke Server (Modul 6 & 7)
  const handleToggleLight = async () => {
    setToggling(true);
    try {
      const res = await api.post('/light-control/toggle');
      setLight(res.data);
    } catch (error) {
      console.error('Gagal mengubah status lampu:', error);
    } finally {
      setToggling(false);
    }
  };
  const handleLogout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setSensors([]);
  };
  if (!isAuthenticated) {
    return <LoginForm onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-tech-bg p-safe-area font-sans text-slate-900">
      {/* Banner Offline Real-Time (Modul 4) */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 bg-tech-danger text-white p-2 text-center text-xs font-bold z-50 animate-pulse">
          ANDA SEDANG OFFLINE — Menampilkan antarmuka dari cache lokal PWA.
        </div>
      )}
      {/* Header */}
      <header className="max-w-5xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
          </div>
          <div>
            <h1 className="text-xl font-black uppercase tracking-tighter">
              SensorNodes <span className="text-tech-primary">Controller</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">
              BFF Connected • JWT Protected
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchDashboardData}
            className="px-3 py-1.5 rounded-lg bg-tech-primary text-white text-xs font-bold"
          >
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-white text-xs font-bold"
          >
            Logout
          </button>
        </div>
      </header>
      {/* Grid Dashboard Responsif (1 Kolom Mobile → 3 Kolom Desktop) */}
      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && sensors.length === 0 ? (
          <p className="text-sm font-semibold text-slate-500">
            Memuat data BFF...
          </p>
        ) : (
          sensors.map((item) => (
            <StatusCard
              key={item.id}
              label={item.deviceName}
              value={item.reading.current}
              unit={item.reading.unit}
              status={item.reading.isOptimal ? 'OK' : 'DANGER'}
              isCompact={false}
            />
          ))
        )}
        <LightControlCard
          isOn={light.isOn}
          brightness={light.brightness}
          onToggle={handleToggleLight}
          isLoading={toggling}
        />
      </main>
    </div>
  );
}

export default App;
