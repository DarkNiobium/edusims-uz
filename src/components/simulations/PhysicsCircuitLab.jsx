import React, { useState } from 'react';
import { Bolt, Zap, Shield, RotateCcw } from 'lucide-react';

export default function PhysicsCircuitLab() {
  const [voltage, setVoltage] = useState(12); // Volts (V)
  const [resistance, setResistance] = useState(6); // Ohms (Ω)
  const [switchOpen, setSwitchOpen] = useState(false);

  // Ohm's Law: I = V / R
  const current = switchOpen ? 0 : (voltage / resistance);
  const power = switchOpen ? 0 : (voltage * current);

  // Bulb brightness opacity
  const brightness = Math.min(power / 50, 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <Bolt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Om Qonuni va Elektr Zanjiri (I = V / R)</h3>
            <p className="text-xs text-slate-400">Kuchlanish va qarshilikning tok kuchiga ta'sirini sinash</p>
          </div>
        </div>

        <button
          onClick={() => setSwitchOpen(!switchOpen)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            switchOpen
              ? 'bg-red-500/20 text-red-300 border-red-500/40'
              : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          }`}
        >
          <Zap className="w-4 h-4" /> Kalit: {switchOpen ? 'OCHIQ (Tok yo\'q)' : 'YOPILGAN (Tok oqmoqda)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Circuit Canvas */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Elektr Schemasi va Tok Harakati
            </span>
            <div className="flex gap-2">
              <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
                I = {current.toFixed(2)} A
              </span>
              <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                P = {power.toFixed(1)} W
              </span>
            </div>
          </div>

          {/* Circuit SVG Diagram */}
          <div className="flex-1 flex items-center justify-center my-4">
            <svg width="420" height="260" viewBox="0 0 420 260" className="w-full h-auto">
              {/* Circuit Wires */}
              <rect x="50" y="40" width="320" height="180" rx="12" fill="none" stroke={switchOpen ? "#334155" : "#f59e0b"} strokeWidth="4" />

              {/* Animated Electrons flow */}
              {!switchOpen && (
                <rect
                  x="50"
                  y="40"
                  width="320"
                  height="180"
                  rx="12"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="4"
                  strokeDasharray="12 16"
                  className="animate-pulse"
                />
              )}

              {/* Battery */}
              <g transform="translate(40, 110)">
                <rect x="0" y="0" width="20" height="40" rx="4" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
                <line x1="5" y1="10" x2="5" y2="30" stroke="#ef4444" strokeWidth="3" />
                <line x1="15" y1="15" x2="15" y2="25" stroke="#3b82f6" strokeWidth="2" />
                <text x="-5" y="60" fill="#cbd5e1" fontSize="12" fontWeight="bold">Manba ({voltage}V)</text>
              </g>

              {/* Resistor */}
              <g transform="translate(180, 25)">
                <rect x="0" y="0" width="60" height="30" rx="6" fill="#1e293b" stroke="#f59e0b" strokeWidth="2" />
                <text x="12" y="20" fill="#fbbf24" fontSize="11" fontWeight="bold">{resistance} Ω</text>
                <text x="0" y="-8" fill="#cbd5e1" fontSize="12" fontWeight="bold">Qarshilik</text>
              </g>

              {/* Light Bulb */}
              <g transform="translate(350, 110)">
                <circle cx="20" cy="20" r="22" fill={switchOpen ? "#1e293b" : "#fbbf24"} opacity={brightness + 0.2} />
                <circle cx="20" cy="20" r="22" fill="none" stroke="#f59e0b" strokeWidth="2" />
                <text x="-10" y="60" fill="#cbd5e1" fontSize="12" fontWeight="bold">Lampa</text>
              </g>
            </svg>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 font-mono flex justify-between">
            <span>Formula: I = V / R = {voltage}V / {resistance}Ω</span>
            <span className="text-amber-400 font-bold">I = {current.toFixed(2)} Amper</span>
          </div>
        </div>

        {/* Sliders Control Panel */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-6">
          <h4 className="text-sm font-bold text-slate-200">Zanjir Ko'rsatkichlarini O'zgartirish:</h4>

          {/* Voltage Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Manba Kuchlanishi (V) = {voltage} V</span>
              <span className="text-slate-500 font-mono">[1 ... 48V]</span>
            </div>
            <input
              type="range"
              min="1"
              max="48"
              step="1"
              value={voltage}
              onChange={(e) => setVoltage(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Resistance Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Qarshilik (R) = {resistance} Ω</span>
              <span className="text-slate-500 font-mono">[1 ... 50Ω]</span>
            </div>
            <input
              type="range"
              min="1"
              max="50"
              step="1"
              value={resistance}
              onChange={(e) => setResistance(parseFloat(e.target.value))}
              className="w-full accent-amber-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Quick Preset Buttons */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-400 block mb-2">Tayyor Rejimlar:</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setVoltage(220); setResistance(20); }}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300 hover:border-amber-500/40 transition"
              >
                Maishiy Tarmoq (220V)
              </button>
              <button
                onClick={() => { setVoltage(12); setResistance(4); }}
                className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-slate-300 hover:border-amber-500/40 transition"
              >
                Avtomobil Akkumulyatori (12V)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
