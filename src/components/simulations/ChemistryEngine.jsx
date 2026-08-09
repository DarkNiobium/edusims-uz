import React, { useState } from 'react';
import { Atom, Zap, RefreshCw, Layers } from 'lucide-react';

const MOLECULES = [
  {
    id: 'h2o',
    name: 'Suv (H₂O)',
    formula: 'H₂O',
    type: 'Kovalent bog\'lanish',
    description: 'Vodrod va kislorod atomlaridan tashkil topgan hayotiy suyuqlik.',
    atoms: [
      { element: 'O', x: 200, y: 150, r: 36, color: '#ef4444' },
      { element: 'H', x: 120, y: 210, r: 24, color: '#3b82f6' },
      { element: 'H', x: 280, y: 210, r: 24, color: '#3b82f6' }
    ],
    bonds: [
      { from: 0, to: 1 },
      { from: 0, to: 2 }
    ]
  },
  {
    id: 'co2',
    name: 'Karbonat Angidrid (CO₂)',
    formula: 'CO₂',
    type: 'Qo\'sh kovalent bog\'lanish',
    description: 'Nafas chiqarishda ajraladigan va fotosintezda ishlatiladigan gaz.',
    atoms: [
      { element: 'C', x: 200, y: 170, r: 34, color: '#64748b' },
      { element: 'O', x: 100, y: 170, r: 30, color: '#ef4444' },
      { element: 'O', x: 300, y: 170, r: 30, color: '#ef4444' }
    ],
    bonds: [
      { from: 0, to: 1, double: true },
      { from: 0, to: 2, double: true }
    ]
  },
  {
    id: 'ch4',
    name: 'Metan (CH₄)',
    formula: 'CH₄',
    type: 'Tetraedrik kovalent',
    description: 'Tabiiy gazning asosiy tarkibiy qismi bo\'lgan uglevodorod.',
    atoms: [
      { element: 'C', x: 200, y: 180, r: 36, color: '#64748b' },
      { element: 'H', x: 200, y: 90, r: 22, color: '#3b82f6' },
      { element: 'H', x: 110, y: 220, r: 22, color: '#3b82f6' },
      { element: 'H', x: 290, y: 220, r: 22, color: '#3b82f6' },
      { element: 'H', x: 200, y: 260, r: 22, color: '#3b82f6' }
    ],
    bonds: [
      { from: 0, to: 1 },
      { from: 0, to: 2 },
      { from: 0, to: 3 },
      { from: 0, to: 4 }
    ]
  }
];

export default function ChemistryEngine() {
  const [selectedMolecule, setSelectedMolecule] = useState(MOLECULES[0]);
  const [phLevel, setPhLevel] = useState(7.0);

  const getPhColor = (val) => {
    if (val < 3) return '#ef4444'; // Strong Acid
    if (val < 6) return '#f97316'; // Weak Acid
    if (val === 7) return '#10b981'; // Neutral
    if (val < 11) return '#3b82f6'; // Weak Base
    return '#8b5cf6'; // Strong Base
  };

  const getPhLabel = (val) => {
    if (val < 3) return 'Kuchli Kislotali (H⁺ mo\'l)';
    if (val < 6.8) return 'Kuchsiz Kislotali';
    if (val >= 6.8 && val <= 7.2) return 'Neytral (Sof suv)';
    if (val <= 11) return 'Kuchsiz Ishqoriy';
    return 'Kuchli Ishqoriy (OH⁻ mo\'l)';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Atom className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Kimyoviy Molekulalar va pH Shkalasi</h3>
            <p className="text-xs text-slate-400">Atom bog'lanishlari va eritmalar kislotaliligini sinash</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Molecule Renderer Canvas */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-emerald-400" /> 2D/3D Strukturaviy Formula
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              {selectedMolecule.type}
            </span>
          </div>

          {/* SVG Molecule Diagram */}
          <div className="flex-1 flex items-center justify-center relative my-4">
            <svg width="400" height="300" viewBox="0 0 400 300" className="w-full h-auto max-h-[280px]">
              {/* Bonds */}
              {selectedMolecule.bonds.map((bond, idx) => {
                const a1 = selectedMolecule.atoms[bond.from];
                const a2 = selectedMolecule.atoms[bond.to];
                return (
                  <g key={idx}>
                    <line
                      x1={a1.x}
                      y1={a1.y}
                      x2={a2.x}
                      y2={a2.y}
                      stroke="#94a3b8"
                      strokeWidth={bond.double ? "6" : "3"}
                      strokeDasharray={bond.double ? "3,3" : "none"}
                    />
                  </g>
                );
              })}

              {/* Atoms */}
              {selectedMolecule.atoms.map((atom, idx) => (
                <g key={idx} className="cursor-pointer transition-transform hover:scale-110">
                  <circle
                    cx={atom.x}
                    cy={atom.y}
                    r={atom.r}
                    fill={atom.color}
                    className="drop-shadow-lg opacity-90 hover:opacity-100"
                  />
                  <text
                    x={atom.x}
                    y={atom.y + 5}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="16"
                    fontWeight="bold"
                    fontFamily="sans-serif"
                  >
                    {atom.element}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <p className="text-sm text-slate-300 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
            {selectedMolecule.description}
          </p>
        </div>

        {/* Controls & pH Titration */}
        <div className="lg:col-span-5 space-y-6">
          {/* Molecule Selection */}
          <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-5 space-y-3">
            <h4 className="text-sm font-bold text-slate-200">Molekulani Tanlang:</h4>
            <div className="grid grid-cols-1 gap-2">
              {MOLECULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMolecule(m)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                    selectedMolecule.id === m.id
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 shadow-md shadow-emerald-950/40'
                      : 'bg-slate-950/40 border-slate-800 text-slate-300 hover:bg-slate-800/60'
                  }`}
                >
                  <span className="font-semibold text-sm">{m.name}</span>
                  <span className="text-xs px-2.5 py-1 rounded-md bg-slate-900 font-mono text-slate-400">
                    {m.formula}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* pH Scale Tester */}
          <div className="bg-slate-900/80 rounded-3xl border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-400" /> pH Indikator Shkalasi
              </span>
              <span
                className="px-3 py-1 text-sm font-bold rounded-lg text-white"
                style={{ backgroundColor: getPhColor(phLevel) }}
              >
                pH {phLevel.toFixed(1)}
              </span>
            </div>

            <div>
              <input
                type="range"
                min="0"
                max="14"
                step="0.1"
                value={phLevel}
                onChange={(e) => setPhLevel(parseFloat(e.target.value))}
                className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>0 (Kislota)</span>
                <span>7 (Neytral)</span>
                <span>14 (Ishqor)</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-center">
              <span className="text-xs font-semibold text-slate-300 block">
                {getPhLabel(phLevel)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
