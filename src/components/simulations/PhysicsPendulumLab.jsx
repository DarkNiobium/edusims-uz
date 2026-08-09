import React, { useState, useEffect, useRef } from 'react';
import { Activity, Play, Pause, RotateCcw } from 'lucide-react';

export default function PhysicsPendulumLab() {
  const [length, setLength] = useState(1.5); // meters
  const [gravity, setGravity] = useState(9.8); // m/s^2 (Earth = 9.8, Moon = 1.6, Jupiter = 24.79)
  const [isRunning, setIsRunning] = useState(true);
  const [angle, setAngle] = useState(30); // degrees

  const animRef = useRef(null);
  const angleRef = useRef(30);
  const velRef = useRef(0);

  // Period T = 2 * PI * sqrt(L / g)
  const period = 2 * Math.PI * Math.sqrt(length / gravity);

  useEffect(() => {
    let lastTime = performance.now();

    const updateAnim = (time) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      if (isRunning) {
        // Simple pendulum angular acceleration: alpha = - (g / L) * sin(theta)
        const rad = (angleRef.current * Math.PI) / 180;
        const alpha = -(gravity / length) * Math.sin(rad);
        velRef.current += alpha * dt * 5; // scaled speed
        angleRef.current += velRef.current * dt * 50;

        setAngle(angleRef.current);
      }

      animRef.current = requestAnimationFrame(updateAnim);
    };

    animRef.current = requestAnimationFrame(updateAnim);
    return () => cancelAnimationFrame(animRef.current);
  }, [isRunning, gravity, length]);

  // Convert angle & length to SVG coordinates
  const svgL = length * 100; // pixels scale
  const rad = (angle * Math.PI) / 180;
  const bobX = 200 + svgL * Math.sin(rad);
  const bobY = 30 + svgL * Math.cos(rad);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Matematik Ma'yatnik va Tebranish Davri</h3>
            <p className="text-xs text-slate-400">T = 2π√(L/g) formulasi va tebranishlar simulyatsiyasi</p>
          </div>
        </div>

        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 border ${
            isRunning ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
          }`}
        >
          {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {isRunning ? 'Tanaffus (Pause)' : 'Boshlash (Play)'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Canvas Display */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Ma'yatnik Harakati
            </span>
            <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-red-500/10 text-red-400 border border-red-500/20">
              Tebranish Davri T = {period.toFixed(2)} sek
            </span>
          </div>

          <div className="flex-1 flex items-center justify-center my-2">
            <svg width="400" height="280" viewBox="0 0 400 280" className="bg-slate-950 rounded-2xl border border-slate-800">
              {/* Ceiling */}
              <line x1="120" y1="30" x2="280" y2="30" stroke="#475569" strokeWidth="4" />

              {/* String */}
              <line x1="200" y1="30" x2={bobX} y2={bobY} stroke="#94a3b8" strokeWidth="2.5" />

              {/* Bob Weight */}
              <circle cx={bobX} cy={bobY} r="18" fill="#ef4444" className="drop-shadow-lg" />
              <circle cx={bobX} cy={bobY} r="6" fill="#fca5a5" />
            </svg>
          </div>
        </div>

        {/* Sliders Control Panel */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-6">
          <h4 className="text-sm font-bold text-slate-200">Parametrlarni O'zgartirish:</h4>

          {/* Length Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Ip Uzunligi (L) = {length} metr</span>
              <span className="text-slate-500 font-mono">[0.5 ... 2.2m]</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.2"
              step="0.1"
              value={length}
              onChange={(e) => setLength(parseFloat(e.target.value))}
              className="w-full accent-red-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Gravity Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Gravitatsiya (g) = {gravity} m/s²</span>
              <span className="text-slate-500 font-mono">[1.6 ... 24.8]</span>
            </div>
            <input
              type="range"
              min="1.6"
              max="24.8"
              step="0.2"
              value={gravity}
              onChange={(e) => setGravity(parseFloat(e.target.value))}
              className="w-full accent-red-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Planet Presets */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-400 block mb-2">Sayyoralar Modellari:</span>
            <div className="grid grid-cols-3 gap-2 text-center">
              <button
                onClick={() => setGravity(9.8)}
                className={`p-2 rounded-xl border text-xs font-bold transition ${gravity === 9.8 ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'bg-slate-950 text-slate-400 border-slate-800'}`}
              >
                Yer (9.8)
              </button>
              <button
                onClick={() => setGravity(1.62)}
                className={`p-2 rounded-xl border text-xs font-bold transition ${gravity === 1.62 ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'bg-slate-950 text-slate-400 border-slate-800'}`}
              >
                Oy (1.62)
              </button>
              <button
                onClick={() => setGravity(24.79)}
                className={`p-2 rounded-xl border text-xs font-bold transition ${gravity === 24.79 ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'bg-slate-950 text-slate-400 border-slate-800'}`}
              >
                Yupiter (24.8)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
