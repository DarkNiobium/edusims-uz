import React, { useState } from 'react';
import { Sparkles, Bot, CheckCircle, Key } from 'lucide-react';
import { generateAIGameScenario } from '../../services/geminiService';

export default function AIGeneratorWizard() {
  const [subject, setSubject] = useState('Fizika');
  const [topic, setTopic] = useState('Om Qonuni va Tok kuchi');
  const [grade, setGrade] = useState('8-sinf');
  const [gameType, setGameType] = useState('Simulation');
  const [apiKey, setApiKey] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [generatedScenario, setGeneratedScenario] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [score, setScore] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setGeneratedScenario(null);
    setScore(null);
    setUserAnswers({});

    try {
      const scenario = await generateAIGameScenario({
        subject,
        topic,
        grade,
        gameType,
        apiKey
      });
      setGeneratedScenario(scenario);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCheckAnswers = () => {
    if (!generatedScenario || !generatedScenario.questions) return;
    let correctCount = 0;
    generatedScenario.questions.forEach((q) => {
      if (userAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });
    setScore(correctCount);
  };

  return (
    <div className="space-y-6 py-4">
      {/* Header Banner */}
      <div className="bg-white p-6 rounded-2xl border border-zinc-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-white font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-900 font-display">AI O'yin va Simulyatsiya Yaratgich</h2>
            <p className="text-xs text-zinc-500">Gemini 3.1 Flash Lite asosida yangi ssenariylar yaratish</p>
          </div>
        </div>

        {/* API Key Input */}
        <div className="flex items-center gap-2 bg-zinc-50 px-3 py-2 rounded-xl border border-zinc-200">
          <Key className="w-4 h-4 text-zinc-500" />
          <input
            type="password"
            placeholder="Gemini API Kaliti (Ixtiyoriy)"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            className="bg-transparent text-xs text-zinc-800 outline-none w-48 font-mono placeholder:text-zinc-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Prompt Builder Wizard */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-zinc-200 p-6 space-y-4">
          <h3 className="text-sm font-bold text-zinc-900 flex items-center gap-2 font-display">
            <Bot className="w-4 h-4 text-zinc-700" /> O'yin Parametrlari:
          </h3>

          <form onSubmit={handleGenerate} className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-zinc-600 block mb-1">Fan (Subject)</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-900 outline-none"
              >
                <option value="Fizika">Fizika</option>
                <option value="Kimyo">Kimyo</option>
                <option value="Matematika">Matematika</option>
                <option value="Informatika">Informatika</option>
                <option value="Biologiya">Biologiya</option>
                <option value="Tarix">Tarix va Geografiya</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-600 block mb-1">Dars Mavzusi (Topic)</label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Masalan: Fotosintez, Pifagor teoremasi..."
                className="w-full p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs text-zinc-900 outline-none font-medium"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-zinc-600 block mb-1">Daraja (Grade)</label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-900 outline-none"
                >
                  {['5-daraja', '6-daraja', '7-daraja', '8-daraja', '9-daraja', '10-daraja', '11-daraja'].map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-600 block mb-1">O'yin Turi</label>
                <select
                  value={gameType}
                  onChange={(e) => setGameType(e.target.value)}
                  className="w-full p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs font-bold text-zinc-900 outline-none"
                >
                  <option value="Simulation">Simulyatsiya</option>
                  <option value="Quiz">Viktorina</option>
                  <option value="Memory Match">Xotira O'yini</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs flex items-center justify-center gap-2 transition disabled:opacity-50"
            >
              {isLoading ? (
                <span>AI Ssenariy Yaratilmoqda...</span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> AI O'yini Yaratish
                </>
              )}
            </button>
          </form>
        </div>

        {/* Live Scenario Player */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-zinc-200 p-6 flex flex-col justify-between min-h-[380px]">
          {isLoading ? (
            <div className="flex-1 flex flex-col items-center justify-center py-16 space-y-3 text-center">
              <div className="w-10 h-10 rounded-full border-4 border-zinc-900 border-t-transparent animate-spin" />
              <p className="text-xs font-bold text-zinc-700">
                Gemini 3.1 Flash Lite ssenariy yaratmoqda...
              </p>
            </div>
          ) : generatedScenario ? (
            <div className="space-y-6">
              <div className="border-b border-zinc-100 pb-3">
                <span className="px-2.5 py-0.5 text-[10px] font-mono font-bold rounded tag-blue">
                  {subject} • {grade}
                </span>
                <h3 className="text-lg font-bold text-zinc-900 mt-2 font-display">
                  {generatedScenario.title}
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  {generatedScenario.description}
                </p>
              </div>

              {generatedScenario.questions && (
                <div className="space-y-4">
                  {generatedScenario.questions.map((q, qIdx) => (
                    <div key={q.id} className="bg-zinc-50 p-4 rounded-xl border border-zinc-200 space-y-3">
                      <span className="text-xs font-bold text-zinc-900">Savol {qIdx + 1}: {q.question}</span>
                      <div className="grid grid-cols-1 gap-2">
                        {q.options.map((opt, oIdx) => (
                          <button
                            key={oIdx}
                            onClick={() => setUserAnswers({ ...userAnswers, [q.id]: oIdx })}
                            className={`w-full p-3 rounded-lg border text-xs font-medium text-left transition ${
                              userAnswers[q.id] === oIdx
                                ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                                : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={handleCheckAnswers}
                      className="px-4 py-2 rounded-xl bg-zinc-900 text-white font-bold text-xs flex items-center gap-2"
                    >
                      <CheckCircle className="w-4 h-4" /> Natijani Tekshirish
                    </button>

                    {score !== null && (
                      <span className="text-xs font-mono font-bold text-zinc-800">
                        Natijangiz: {score} / {generatedScenario.questions.length} to'g'ri!
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-16 text-center space-y-2 text-zinc-400">
              <Bot className="w-10 h-10 stroke-[1.5]" />
              <p className="text-xs max-w-sm text-zinc-500">
                Parametrlarni tanlang va tugmani bosing. AI tayyor ssenariyni yaratib beradi.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
