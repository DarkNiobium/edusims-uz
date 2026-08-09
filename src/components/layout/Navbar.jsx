import React from 'react';
import { BookOpen, Sparkles, Atom } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, lang, setLang }) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-zinc-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => setActiveTab('catalog')}
        >
          <div className="w-9 h-9 rounded-lg bg-zinc-900 flex items-center justify-center text-white font-bold">
            <Atom className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-lg text-zinc-900 tracking-tight font-display">
                EduSims
              </span>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200">
                UZ
              </span>
            </div>
            <p className="text-[10px] text-zinc-500 font-medium">
              Interaktiv Simulyatsiyalar Platformasi
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-lg border border-zinc-200">
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'catalog'
                ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200/80 font-bold'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Laboratoriyalar
          </button>

          <button
            onClick={() => setActiveTab('ai-wizard')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition flex items-center gap-2 ${
              activeTab === 'ai-wizard'
                ? 'bg-white text-zinc-900 shadow-sm border border-zinc-200/80 font-bold'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> AI Generator
          </button>
        </div>

        {/* Language Picker */}
        <div className="flex items-center gap-1 bg-zinc-100 p-1 rounded-lg border border-zinc-200 text-xs font-semibold">
          <button
            onClick={() => setLang('uz')}
            className={`px-2.5 py-1 rounded-md transition ${lang === 'uz' ? 'bg-white text-zinc-900 shadow-sm font-bold' : 'text-zinc-500'}`}
          >
            UZ
          </button>
          <button
            onClick={() => setLang('ru')}
            className={`px-2.5 py-1 rounded-md transition ${lang === 'ru' ? 'bg-white text-zinc-900 shadow-sm font-bold' : 'text-zinc-500'}`}
          >
            RU
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-2.5 py-1 rounded-md transition ${lang === 'en' ? 'bg-white text-zinc-900 shadow-sm font-bold' : 'text-zinc-500'}`}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
