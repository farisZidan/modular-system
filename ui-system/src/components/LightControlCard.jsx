import React from 'react';
const LightControlCard = ({
  isOn,
  brightness = 80,
  onToggle,
  isLoading = false,
}) => {
  return (
    <div
      className={`p-safe-area rounded-xl border-l-8 shadow-sm transition-all duration-300 flex flex-col
justify-between ${
        isOn
          ? 'border-tech-warning bg-amber-50 text-slate-900'
          : 'border-slate-300 bg-white text-slate-700'
      }`}
    >
      {/* Header Kartu */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">
            Smart Home Controller
          </p>
          <h2 className="text-xl font-black mt-1">Lampu Utama</h2>
        </div>
        {/* Indikator Visual Bohlam */}
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold
transition-colors ${
            isOn
              ? 'bg-tech-warning text-white shadow-md'
              : 'bg-slate-200 text-slate-500'
          }`}
          aria-label={isOn ? 'Lampu Menyala' : 'Lampu Mati'}
        >
          {isOn ? '☀' : '○'}
        </div>
      </div>
      {/* Info Status & Intensitas */}
      <div className="mt-4 flex items-baseline gap-2">
        <span className="text-2xl font-black">{isOn ? 'MENYALA' : 'MATI'}</span>
        <span className="text-xs font-semibold text-slate-500">
          • Brightness: {isOn ? `${brightness}%` : '0%'}
        </span>
      </div>
      {/* Tombol Interaktif */}
      <div className="mt-4 pt-3 border-t border-black/5">
        <button
          type="button"
          onClick={onToggle}
          disabled={isLoading}

          className={`w-full py-2.5 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-
all ${
            isOn
              ? 'bg-tech-warning text-white hover:opacity-90'
              : 'bg-tech-primary text-white hover:opacity-90'
          } disabled:opacity-50`}
        >
          {isLoading
            ? 'Menyinkronkan...'
            : isOn
              ? 'Matikan Lampu'
              : 'Nyalakan Lampu'}
        </button>
      </div>
    </div>
  );
};
export default LightControlCard;
