import React from 'react';
import { X, ExternalLink, Info, Layers, Tag } from 'lucide-react';
import ChemistryEngine from './ChemistryEngine';
import CoordinateGrapher from './CoordinateGrapher';
import ComputerScienceEngine from './ComputerScienceEngine';
import HistoryTimeline from './HistoryTimeline';
import PhysicsCircuitLab from './PhysicsCircuitLab';
import PhysicsPendulumLab from './PhysicsPendulumLab';
import MathFractionPizza from './MathFractionPizza';

export default function SimulationModal({ tool, onClose, lang = 'uz' }) {
  if (!tool) return null;

  const titleText = tool.title
    ? typeof tool.title === 'object'
      ? tool.title[lang] || tool.title.uz || tool.title.ru || tool.title.en || String(tool.title)
      : String(tool.title)
    : 'Laboratoriya';

  const descText = tool.description
    ? typeof tool.description === 'object'
      ? tool.description[lang] || tool.description.uz || tool.description.ru || tool.description.en || String(tool.description)
      : String(tool.description)
    : '';

  const renderContent = () => {
    // 1. Direct interactive component
    if (tool.interactiveComponent) {
      switch (tool.interactiveComponent) {
        case 'ChemistryEngine': return <ChemistryEngine />;
        case 'CoordinateGrapher': return <CoordinateGrapher />;
        case 'ComputerScienceEngine': return <ComputerScienceEngine />;
        case 'HistoryTimeline': return <HistoryTimeline />;
        case 'PhysicsCircuitLab': return <PhysicsCircuitLab />;
        case 'PhysicsPendulumLab': return <PhysicsPendulumLab />;
        case 'MathFractionPizza': return <MathFractionPizza />;
        default: break;
      }
    }

    // 2. Iframe Embed (PhET, VisuAlgo, GeoGebra, Desmos, etc.)
    if (tool.embedUrl) {
      return (
        <div className="w-full h-[620px] rounded-xl overflow-hidden bg-zinc-100 border border-zinc-200">
          <iframe
            src={tool.embedUrl}
            title={titleText}
            className="w-full h-full border-0"
            allowFullScreen
          />
        </div>
      );
    }

    // 3. Truthful fallback (Detailed Info card, NO fake component rendering)
    return (
      <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-8 space-y-6 text-zinc-900">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-zinc-900 text-white flex items-center justify-center font-bold">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold font-display">{titleText}</h3>
            <p className="text-xs text-zinc-500 font-mono">Kategoriya: {tool.category}</p>
          </div>
        </div>

        <p className="text-sm text-zinc-700 leading-relaxed">{descText}</p>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-zinc-200">
          <span className="text-xs font-mono font-bold text-zinc-500 mr-2 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5" /> Kalit So'zlar:
          </span>
          {(tool.tags || []).map((t, idx) => (
            <span key={idx} className="px-2.5 py-1 rounded bg-white border border-zinc-200 text-xs font-mono text-zinc-600">
              #{t}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-6 bg-zinc-950/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-5xl bg-white border border-zinc-200 rounded-2xl p-6 lg:p-8 shadow-xl relative space-y-4 max-h-[94vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <div>
            <span className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-wider">
              {tool.category} {tool.provider ? `• ${tool.provider}` : ''}
            </span>
            <h2 className="text-xl font-bold text-zinc-900 font-display">
              {titleText}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-zinc-100 border border-zinc-200 text-zinc-600 hover:text-zinc-900 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div>{renderContent()}</div>
      </div>
    </div>
  );
}
