import React, { useState } from 'react';
import { LAB_TOOLS } from '../../data/labTools';
import { Search, BookOpen, Layers, ArrowUpRight } from 'lucide-react';

const SUBJECT_TAXONOMY = [
  { id: 'All', name: { uz: 'Barcha Fanlar', ru: 'Все Предметы', en: 'All Subjects' } },
  { id: 'Physics', name: { uz: 'Fizika', ru: 'Физика', en: 'Physics' } },
  { id: 'Chemistry', name: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' } },
  { id: 'Math', name: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' } },
  { id: 'Computer Science', name: { uz: 'Informatika', ru: 'Информатика', en: 'Computer Science' } },
  { id: 'Biology', name: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' } },
  { id: 'Astronomy', name: { uz: 'Astronomiya', ru: 'Астрономия', en: 'Astronomy' } },
  { id: 'Earth Science', name: { uz: 'Geografiya va Yer Fanlari', ru: 'География и Науки о Земле', en: 'Earth Science' } }
];

export default function SubjectCatalog({ onSelectSimulation, lang = 'uz' }) {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = LAB_TOOLS.filter((tool) => {
    const matchesSubject = selectedSubject === 'All' || tool.category === selectedSubject;

    const titleStr = tool.title
      ? typeof tool.title === 'object'
        ? `${tool.title.uz || ''} ${tool.title.ru || ''} ${tool.title.en || ''}`
        : String(tool.title)
      : '';

    const descStr = tool.description
      ? typeof tool.description === 'object'
        ? `${tool.description.uz || ''} ${tool.description.ru || ''} ${tool.description.en || ''}`
        : String(tool.description)
      : '';

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      q === '' ||
      titleStr.toLowerCase().includes(q) ||
      descStr.toLowerCase().includes(q) ||
      (tool.tags || []).some((t) => t.toLowerCase().includes(q));

    return matchesSubject && matchesSearch;
  });

  return (
    <div className="space-y-6 py-4">
      {/* Editorial Header */}
      <div className="bg-white rounded-xl border border-zinc-200 p-6 md:p-8 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-zinc-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-zinc-700" /> Katalog
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-zinc-900 font-display tracking-tight">
          Interaktiv Simulyatsiyalar va Laboratoriyalar
        </h1>

        <p className="text-xs md:text-sm text-zinc-600 max-w-2xl leading-relaxed">
          Jami <strong className="text-zinc-900 font-bold">{LAB_TOOLS.length} ta</strong> interaktiv laboratoriya, PhET simulyatsiyalari va vizual tajribalar to'plami.
        </p>

        {/* Search Input */}
        <div className="pt-2 max-w-lg">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5" />
            <input
              type="text"
              placeholder="Mavzu yoki kalit so'z bo'yicha qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 outline-none focus:border-zinc-400 transition font-medium placeholder:text-zinc-400"
            />
          </div>
        </div>
      </div>

      {/* Subject Filter Tabs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-medium text-zinc-500">
          <span>Fan toifalari:</span>
          <span className="font-mono text-zinc-500">
            Natija: <strong className="text-zinc-900">{filteredTools.length}</strong> / {LAB_TOOLS.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {SUBJECT_TAXONOMY.map((sub) => {
            const isActive = selectedSubject === sub.id;
            const count = sub.id === 'All' ? LAB_TOOLS.length : LAB_TOOLS.filter((t) => t.category === sub.id).length;
            return (
              <button
                key={sub.id}
                onClick={() => setSelectedSubject(sub.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition border ${
                  isActive
                    ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                    : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-300 hover:text-zinc-900'
                }`}
              >
                {sub.name[lang] || sub.name.uz} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Simulation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTools.length > 0 ? (
          filteredTools.map((tool) => {
            const titleText = tool.title ? (tool.title[lang] || tool.title.uz || tool.title.ru || tool.title.en || tool.title) : 'Laboratoriya';
            const descText = tool.description ? (tool.description[lang] || tool.description.uz || tool.description.ru || tool.description.en || tool.description) : '';

            return (
              <div
                key={tool.id}
                onClick={() => onSelectSimulation(tool)}
                className="minimal-card p-4 flex flex-col justify-between h-full space-y-3 cursor-pointer group hover:border-zinc-400 transition"
              >
                <div className="space-y-2.5">
                  {/* Image Thumbnail */}
                  <div className="h-40 w-full rounded-lg overflow-hidden bg-zinc-100 border border-zinc-200/80 relative">
                    <img
                      src={tool.thumbnailUrl || 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=600&q=80'}
                      alt={typeof titleText === 'string' ? titleText : 'Laboratoriya'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded tag-blue font-mono">
                      {tool.category}
                    </span>
                    {tool.provider && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] font-mono font-medium rounded bg-white/90 text-zinc-700 border border-zinc-200 backdrop-blur shadow-sm">
                        {tool.provider}
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-zinc-900 group-hover:text-zinc-600 transition leading-snug line-clamp-2 font-display">
                    {titleText}
                  </h3>

                  {descText && (
                    <p className="text-xs text-zinc-500 leading-relaxed line-clamp-2">
                      {descText}
                    </p>
                  )}
                </div>

                {/* Card Footer */}
                <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[11px] font-mono text-zinc-400">
                    {tool.type === 'interactive' ? 'Interaktiv Dvijok' : (tool.provider || 'Simulyatsiya')}
                  </span>

                  <div className="flex items-center gap-1 text-zinc-900 font-mono text-[11px]">
                    <span>Ishga tushirish</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full py-12 text-center space-y-2 bg-white rounded-xl border border-zinc-200">
            <BookOpen className="w-8 h-8 text-zinc-400 mx-auto" />
            <h4 className="text-sm font-bold text-zinc-800">Ushbu so'rov bo'yicha simulyatsiya topilmadi</h4>
            <p className="text-xs text-zinc-500">Filtrni tozalang yoki boshqa kalit so'z kiriting.</p>
          </div>
        )}
      </div>
    </div>
  );
}
