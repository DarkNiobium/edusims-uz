import React, { useState } from 'react';
import { Terminal, ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

export default function ComputerScienceEngine() {
  const [gate, setGate] = useState('AND'); // AND | OR | NOT | XOR
  const [inputA, setInputA] = useState(false);
  const [inputB, setInputB] = useState(false);

  const calculateOutput = (g, a, b) => {
    switch (g) {
      case 'AND': return a && b;
      case 'OR': return a || b;
      case 'NOT': return !a;
      case 'XOR': return (a && !b) || (!a && b);
      default: return false;
    }
  };

  const output = calculateOutput(gate, inputA, inputB);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-100">Mantiqiy Elementlar va Sxemalar (Logic Gates)</h3>
            <p className="text-xs text-slate-400">Raqamli mantiq va haqiqiylik jadvallari simulyatsiyasi</p>
          </div>
        </div>

        {/* Gate Switchers */}
        <div className="flex flex-wrap gap-1.5">
          {['AND', 'OR', 'NOT', 'XOR'].map((g) => (
            <button
              key={g}
              onClick={() => setGate(g)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border ${
                gate === g
                  ? 'bg-purple-500/20 border-purple-500/50 text-purple-300 shadow-md'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {g} Ventili
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Visual Canvas */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between min-h-[380px] relative overflow-hidden">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
              Mantiqiy Sxema Vizualizatsiyasi
            </span>
            <span className={`px-3 py-1 text-xs font-bold rounded-full ${output ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'}`}>
              CHIQISH (Output): {output ? '1 (HIGH)' : '0 (LOW)'}
            </span>
          </div>

          {/* Logic Gate Circuit Diagram */}
          <div className="flex-1 flex items-center justify-center my-4 relative">
            <div className="flex items-center gap-8 w-full max-w-md justify-between bg-slate-950 p-6 rounded-2xl border border-slate-800">
              {/* Inputs */}
              <div className="flex flex-col gap-6">
                <button
                  onClick={() => setInputA(!inputA)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-sm font-bold border transition ${
                    inputA ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 'bg-slate-900 text-slate-400 border-slate-800'
                  }`}
                >
                  {inputA ? <ToggleRight className="w-5 h-5 text-purple-400" /> : <ToggleLeft className="w-5 h-5 text-slate-600" />}
                  Kirish A: {inputA ? '1' : '0'}
                </button>

                {gate !== 'NOT' && (
                  <button
                    onClick={() => setInputB(!inputB)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-sm font-bold border transition ${
                      inputB ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' : 'bg-slate-900 text-slate-400 border-slate-800'
                    }`}
                  >
                    {inputB ? <ToggleRight className="w-5 h-5 text-purple-400" /> : <ToggleLeft className="w-5 h-5 text-slate-600" />}
                    Kirish B: {inputB ? '1' : '0'}
                  </button>
                )}
              </div>

              {/* Gate Icon */}
              <div className="w-20 h-20 rounded-2xl bg-purple-600/20 border-2 border-purple-500/50 flex flex-col items-center justify-center text-purple-300 font-black text-xl shadow-lg shadow-purple-950/40">
                {gate}
                <span className="text-[10px] text-purple-400 font-normal mt-0.5">Ventili</span>
              </div>

              {/* Output Light Indicator */}
              <div className="flex flex-col items-center">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                  output ? 'bg-emerald-500 border-emerald-300 shadow-lg shadow-emerald-500/50 scale-110 text-white' : 'bg-slate-900 border-slate-700 text-slate-600'
                }`}>
                  <span className="font-black text-lg">{output ? '1' : '0'}</span>
                </div>
                <span className="text-[11px] font-semibold text-slate-400 mt-2">Natija</span>
              </div>
            </div>
          </div>
        </div>

        {/* Truth Table Panel */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-4">
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-purple-400" /> Haqiqiylik Jadvali (Truth Table): {gate}
          </h4>

          <div className="overflow-hidden rounded-xl border border-slate-800">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-950 text-slate-400 uppercase">
                <tr>
                  <th className="p-3">Input A</th>
                  {gate !== 'NOT' && <th className="p-3">Input B</th>}
                  <th className="p-3 text-purple-400">Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 bg-slate-900/50 text-slate-300">
                {gate === 'NOT' ? (
                  [
                    { a: false, out: true },
                    { a: true, out: false }
                  ].map((row, idx) => (
                    <tr key={idx} className={inputA === row.a ? 'bg-purple-500/15 font-bold text-purple-200' : ''}>
                      <td className="p-3">{row.a ? '1' : '0'}</td>
                      <td className="p-3 text-purple-400">{row.out ? '1' : '0'}</td>
                    </tr>
                  ))
                ) : (
                  [
                    { a: false, b: false },
                    { a: false, b: true },
                    { a: true, b: false },
                    { a: true, b: true }
                  ].map((row, idx) => {
                    const outVal = calculateOutput(gate, row.a, row.b);
                    const isActive = inputA === row.a && inputB === row.b;
                    return (
                      <tr key={idx} className={isActive ? 'bg-purple-500/15 font-bold text-purple-200' : ''}>
                        <td className="p-3">{row.a ? '1' : '0'}</td>
                        <td className="p-3">{row.b ? '1' : '0'}</td>
                        <td className="p-3 text-purple-400">{outVal ? '1' : '0'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
