import React, { useState } from 'react';
import { BookOpen, Calendar, ChevronRight } from 'lucide-react';

const EVENTS = [
  {
    year: 'IX-X asrlar',
    title: 'Somoniylar Davlati va Birinchi Sharq Renessansi',
    location: 'Buxoro, Samarqand',
    description: 'Al-Xorazmiy, Al-Farg\'oniy, Abu Rayhon Beruniy va Ibn Sino ijod qilgan ilmiy uyg\'onish davri.',
    details: 'Algebra faniga asos solindi, astronomiya, tibbiyot va geografiya sohalarida jahon kashfiyotlari qilindi.'
  },
  {
    year: '1370-1405 yillar',
    title: 'Amir Temur Saltanati va Ikkinchi Renessans',
    location: 'Samarqand (Poytaxt)',
    description: 'Buyuk Ipak Yo\'lini birlashtirgan, Samarqandni dunyo poytaxtiga aylantirgan qudratli davlat.',
    details: 'Mirzo Ulug\'bek Buxoro va Samarqandda rasadxona hamda madrasalar barpo etib, 1018 ta yulduz jadvalini yaratdi.'
  },
  {
    year: '1483-1530 yillar',
    title: 'Zahiriddin Muhammad Bobur va Boburiylar Saltanati',
    location: 'Andijon, Qobul, Agra',
    description: 'Boburnoma asari muallifi, Hindistonda Buyuk Boburiylar sulolasiga asos solgan hukmdor va shoir.',
    details: 'Tadj-Mahal va me\'moriy obidalar bunyod etildi, ilm-fan va adabiyot gullab-yashnadi.'
  },
  {
    year: '1991 yil 31 avgust',
    title: 'O\'zbekiston Respublikasi Mustaqilligi',
    location: 'Toshkent',
    description: 'O\'zbekiston Mustaqillikka erishdi va suveren davlat sifatida dunyo xaritasida paydo bo\'ldi.',
    details: 'O\'zbekiston BMT a\'zosiga aylandi va o\'z Konstitutsiyasini qabul qildi.'
  }
];

export default function HistoryTimeline() {
  const [selectedIndex, setSelectedIndex] = useState(1);
  const activeEvent = EVENTS[selectedIndex];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3 bg-slate-900/60 p-4 rounded-2xl border border-slate-800 backdrop-blur-md">
        <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-100">O'zbekiston va Jahon Tarixi Taymlayni</h3>
          <p className="text-xs text-slate-400">Buyuk davrlar, sivilizatsiyalar va tarixiy voqealar xronologiyasi</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timeline Bar */}
        <div className="lg:col-span-5 bg-slate-900/80 rounded-3xl border border-slate-800 p-6 space-y-3">
          <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 mb-4 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-amber-400" /> Tarixiy Bosqichlar:
          </h4>

          <div className="space-y-2 relative before:absolute before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
            {EVENTS.map((evt, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left p-3.5 pl-9 rounded-2xl border transition-all relative ${
                  selectedIndex === idx
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-200 shadow-md shadow-amber-950/40'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:bg-slate-800/60'
                }`}
              >
                <div
                  className={`absolute left-2.5 top-5 w-3 h-3 rounded-full border-2 transition ${
                    selectedIndex === idx ? 'bg-amber-400 border-amber-200 scale-125' : 'bg-slate-800 border-slate-700'
                  }`}
                />
                <span className="text-xs font-mono font-bold text-amber-400 block">{evt.year}</span>
                <span className="text-sm font-semibold text-slate-200 block truncate">{evt.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Event Details Display */}
        <div className="lg:col-span-7 bg-slate-900/80 rounded-3xl border border-slate-800 p-8 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 text-xs font-mono font-bold rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {activeEvent.year}
              </span>
              <span className="text-xs font-semibold text-slate-400">
                Joylashuv: {activeEvent.location}
              </span>
            </div>

            <h2 className="text-2xl font-black text-slate-100 mb-4 leading-tight">
              {activeEvent.title}
            </h2>

            <p className="text-base text-slate-300 mb-6 leading-relaxed">
              {activeEvent.description}
            </p>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <h5 className="text-xs uppercase font-bold text-amber-400 mb-1 flex items-center gap-1">
                <ChevronRight className="w-3.5 h-3.5" /> Tarixiy Ahamiyati:
              </h5>
              <p className="text-sm text-slate-300 leading-normal">
                {activeEvent.details}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
