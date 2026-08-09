import React, { useState } from 'react';
import { Calculator, RefreshCw, Sliders } from 'lucide-react';

export default function CoordinateGrapher() {
  const [funcType, setFuncType] = useState('quadratic'); // quadratic | linear
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [c, setC] = useState(-4);

  // Generate SVG path for graph
  const width = 400;
  const height = 300;
  const scale = 20; // 20px per unit
  const originX = width / 2;
  const originY = height / 2;

  const points = [];
  for (let px = 0; px <= width; px += 2) {
    const x = (px - originX) / scale;
    let y = 0;
    if (funcType === 'quadratic') {
      y = a * x * x + b * x + c;
    } else {
      y = a * x + b;
    }
    const py = originY - y * scale;
    if (py >= 0 && py <= height) {
      points.push(`${px},${py}`);
    }
  }

  const pathData = points.length > 0 ? `M ${points.join(' L ')}` : '';

  // Calculate roots for quadratic formula
  let root1 = null;
  let root2 = null;
  if (funcType === 'quadratic' && a !== 0) {
    const D = b * b - 4 * a * c;
    if (D >= 0) {
      root1 = ((-b + Math.sqrt(D)) / (2 * a)).toFixed(2);
      root2 = ((-b - Math.sqrt(D)) / (2 * a)).toFixed(2);
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
            <Calculator className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Funksiya Grafiklari va Koordinata Tizimi</h3>
            <p className="text-xs text-slate-400">Parametrlarni o'zgartirib grafiklar holatini kuzatish</p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setFuncType('quadratic')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              funcType === 'quadratic'
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            Kvadratik (y = ax² + bx + c)
          </button>
          <button
            onClick={() => setFuncType('linear')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              funcType === 'linear'
                ? 'bg-blue-500/20 border-blue-500/50 text-blue-300'
                : 'bg-slate-950 border-slate-800 text-slate-400'
            }`}
          >
            Chiziqli (y = kx + b)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Graph Display Canvas */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Interaktiv Plotter
            </span>
            <span className="px-3 py-1 text-sm font-mono font-bold rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              {funcType === 'quadratic'
                ? `y = ${a}x² ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}x ${c >= 0 ? '+ ' + c : '- ' + Math.abs(c)}`
                : `y = ${a}x ${b >= 0 ? '+ ' + b : '- ' + Math.abs(b)}`}
            </span>
          </div>

          {/* SVG Graph Canvas */}
          <div className="flex-1 flex items-center justify-center my-2">
            <svg width={width} height={height} className="bg-slate-950 rounded-2xl border border-slate-800/80 shadow-inner">
              {/* Grid lines */}
              {Array.from({ length: 21 }).map((_, i) => {
                const x = i * 20;
                const y = i * 20;
                return (
                  <g key={i}>
                    <line x1={x} y1={0} x2={x} y2={height} stroke="#1e293b" strokeWidth="1" />
                    <line x1={0} y1={y} x2={width} y2={y} stroke="#1e293b" strokeWidth="1" />
                  </g>
                );
              })}

              {/* Main Axes */}
              <line x1={0} y1={originY} x2={width} y2={originY} stroke="#475569" strokeWidth="2" />
              <line x1={originX} y1={0} x2={originX} y2={height} stroke="#475569" strokeWidth="2" />

              {/* Axis Labels */}
              <text x={width - 15} y={originY - 8} fill="#94a3b8" fontSize="12" fontWeight="bold">X</text>
              <text x={originX + 8} y={15} fill="#94a3b8" fontSize="12" fontWeight="bold">Y</text>

              {/* Curve / Function Line */}
              {pathData && <path d={pathData} fill="none" stroke="#3b82f6" strokeWidth="3" />}
            </svg>
          </div>

          {/* Roots Info */}
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 text-xs text-slate-300 flex justify-between font-mono">
            {funcType === 'quadratic' ? (
              root1 !== null ? (
                <span>X ildizlari (Nollari): x₁ = {root1}, x₂ = {root2}</span>
              ) : (
                <span className="text-amber-400">Haqiqiy ildizlar mavjud emas (D &lt; 0)</span>
              )
            ) : (
              <span>Chiziqli funksiya og'ish burchagi k = {a}</span>
            )}
          </div>
        </div>

        {/* Sliders Panel */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-6">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
            <Sliders className="w-4 h-4 text-blue-400" /> Coeffitsientlarni Boshqarish:
          </div>

          {/* Slider A */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Parametr a = {a}</span>
              <span className="text-slate-500 font-mono">[-5 ... 5]</span>
            </div>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={a}
              onChange={(e) => setA(parseFloat(e.target.value))}
              className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider B */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300">Parametr b = {b}</span>
              <span className="text-slate-500 font-mono">[-10 ... 10]</span>
            </div>
            <input
              type="range"
              min="-10"
              max="10"
              step="0.5"
              value={b}
              onChange={(e) => setB(parseFloat(e.target.value))}
              className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Slider C (Only for quadratic) */}
          {funcType === 'quadratic' && (
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Parametr c = {c}</span>
                <span className="text-slate-500 font-mono">[-10 ... 10]</span>
              </div>
              <input
                type="range"
                min="-10"
                max="10"
                step="0.5"
                value={c}
                onChange={(e) => setC(parseFloat(e.target.value))}
                className="w-full accent-blue-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          )}

          <button
            onClick={() => { setA(1); setB(0); setC(-4); }}
            className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Dastlabki holatga qaytarish
          </button>
        </div>
      </div>
    </div>
  );
}
