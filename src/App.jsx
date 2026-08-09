import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import SubjectCatalog from './components/catalog/SubjectCatalog';
import SimulationModal from './components/simulations/SimulationModal';
import AIGeneratorWizard from './components/ai/AIGeneratorWizard';

export default function App() {
  const [activeTab, setActiveTab] = useState('catalog'); // catalog | ai-wizard
  const [activeSimulation, setActiveSimulation] = useState(null);
  const [lang, setLang] = useState('uz');

  return (
    <div className="min-h-screen bg-[#fbfbfa] text-zinc-900 flex flex-col font-sans">
      {/* Main Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6">
        {activeTab === 'catalog' && (
          <SubjectCatalog
            onSelectSimulation={(tool) => setActiveSimulation(tool)}
            lang={lang}
          />
        )}

        {activeTab === 'ai-wizard' && <AIGeneratorWizard />}
      </main>

      {/* Active Simulation Modal */}
      {activeSimulation && (
        <SimulationModal
          tool={activeSimulation}
          onClose={() => setActiveSimulation(null)}
          lang={lang}
        />
      )}

      {/* Minimalist Footer */}
      <footer className="border-t border-zinc-200/80 py-8 px-6 text-center text-xs text-zinc-500 font-mono">
        <p>© 2026 EduSims.uz — Interaktiv Ta'lim va AI Simulyatsiyalar Platformasi.</p>
      </footer>
    </div>
  );
}
