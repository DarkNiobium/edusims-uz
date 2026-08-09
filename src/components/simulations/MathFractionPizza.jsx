import React, { useState } from 'react';
import { PieChart, Plus, Minus } from 'lucide-react';

export default function MathFractionPizza() {
  const [totalSlices, setTotalSlices] = useState(8);
  const [selectedSlices, setSelectedSlices] = useState(3);

  const percentage = ((selectedSlices / totalSlices) * 100).toFixed(1);
  const decimal = (selectedSlices / totalSlices).toFixed(3);

  // Generate SVG Pie Slices
  const slices = [];
  const radius = 100;
  const centerX = 150;
  const centerY = 150;

  for (let i = 0; i < totalSlices; i++) {
    const startAngle = (i * 360) / totalSlices;
    const endAngle = ((i + 1) * 360) / totalSlices;

    const startRad = ((startAngle - 90) * Math.PI) / 180;
    const endRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    const path = `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;

    slices.push({
      id: i,
      path,
      isSelected: i < selectedSlices
    });
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="w-10 h-10 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
          <PieChart className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-100">Oddiy Droblar va Ulushlar Vizualizatsiyasi</h3>
          <p className="text-xs text-slate-400">Pissa tilimlari misolida drob, ulush va foizlarni tushunish</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Canvas Slice Interactive View */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Drob Vizualizatori
            </span>
            <div className="flex gap-2 font-mono">
              <span className="px-3 py-1 text-sm font-bold rounded-lg bg-orange-500/10 text-orange-400 border border-orange-500/20">
                {selectedSlices} / {totalSlices}
              </span>
              <span className="px-3 py-1 text-sm font-bold rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {percentage}%
              </span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center my-4">
            <svg width="300" height="300" viewBox="0 0 300 300" className="drop-shadow-2xl">
              {slices.map((slice) => (
                <path
                  key={slice.id}
                  d={slice.path}
                  fill={slice.isSelected ? '#f97316' : '#1e293b'}
                  stroke="#090d16"
                  strokeWidth="3"
                  className="cursor-pointer transition-colors duration-200 hover:opacity-90"
                  onClick={() => {
                    if (slice.isSelected) {
                      setSelectedSlices(Math.max(1, selectedSlices - 1));
                    } else {
                      setSelectedSlices(Math.min(totalSlices, selectedSlices + 1));
                    }
                  }}
                />
              ))}
            </svg>
          </div>

          <div className="bg-slate-950/60 p-3.5 rounded-2xl border border-slate-800 text-xs text-slate-300 font-mono flex justify-between">
            <span>Drob: {selectedSlices}/{totalSlices}</span>
            <span>O'nli Drob: {decimal}</span>
            <span className="text-orange-400 font-bold">Foiz: {percentage}%</span>
          </div>
        </div>

        {/* Controls */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-6">
          <h4 className="text-sm font-bold text-slate-200">Tilimlarni Boshqarish:</h4>

          {/* Total Slices Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-300 block">Jami bo'laklar soni: {totalSlices}</label>
            <div className="grid grid-cols-4 gap-2">
              {[2, 4, 6, 8, 10, 12, 16].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setTotalSlices(num);
                    setSelectedSlices(Math.min(selectedSlices, num));
                  }}
                  className={`p-2.5 rounded-xl border text-xs font-bold transition font-mono ${
                    totalSlices === num
                      ? 'bg-orange-500/20 text-orange-300 border-orange-500/40'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  1/{num}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Slices Increment/Decrement */}
          <div className="space-y-2 pt-2">
            <label className="text-xs font-semibold text-slate-300 block">Bo'yalgan bo'laklar: {selectedSlices}</label>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedSlices(Math.max(1, selectedSlices - 1))}
                className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:border-orange-500/40 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Minus className="w-4 h-4 text-orange-400" /> Ayirish
              </button>
              <button
                onClick={() => setSelectedSlices(Math.min(totalSlices, selectedSlices + 1))}
                className="flex-1 p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 hover:border-orange-500/40 text-xs font-bold flex items-center justify-center gap-2 transition"
              >
                <Plus className="w-4 h-4 text-orange-400" /> Qo'shish
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
