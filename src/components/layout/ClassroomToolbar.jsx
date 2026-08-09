import React, { useState, useEffect } from 'react';
import { Maximize, Minimize, Edit3, Clock, Trash2 } from 'lucide-react';

export default function ClassroomToolbar({
  isDrawing,
  setIsDrawing,
  penColor,
  setPenColor,
  clearCanvas
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isTimerRunning) {
      interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => console.log(e));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((e) => console.log(e));
      setIsFullscreen(false);
    }
  };

  const formatTime = (totalSec) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-white/95 backdrop-blur px-4 py-2 rounded-xl border border-zinc-200 shadow-md">
      {/* Stopwatch Timer */}
      <div className="flex items-center gap-2 bg-zinc-100 px-3 py-1 rounded-lg border border-zinc-200 text-xs font-mono font-bold text-zinc-800">
        <Clock className="w-3.5 h-3.5 text-zinc-600" />
        <span>{formatTime(seconds)}</span>
        <button
          onClick={() => setIsTimerRunning(!isTimerRunning)}
          className="px-1.5 py-0.5 rounded bg-white text-[10px] uppercase font-bold text-zinc-700 hover:text-zinc-900 border border-zinc-200 ml-1"
        >
          {isTimerRunning ? 'Pauza' : 'Start'}
        </button>
        <button
          onClick={() => { setSeconds(0); setIsTimerRunning(false); }}
          className="text-[10px] text-zinc-400 hover:text-zinc-600 ml-1 font-mono"
        >
          Reset
        </button>
      </div>

      <div className="w-px h-4 bg-zinc-200" />

      {/* Drawing Pen */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => setIsDrawing(!isDrawing)}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition border ${
            isDrawing
              ? 'bg-zinc-900 text-white border-zinc-900 shadow-sm'
              : 'bg-zinc-100 text-zinc-700 border-zinc-200 hover:bg-zinc-200'
          }`}
          title="Doskaga Chizish Ruchkasi"
        >
          <Edit3 className="w-4 h-4" />
        </button>

        {isDrawing && (
          <>
            {['#dc2626', '#d97706', '#2563eb', '#16a34a', '#18181b'].map((color) => (
              <button
                key={color}
                onClick={() => setPenColor(color)}
                className={`w-5 h-5 rounded-full border transition ${
                  penColor === color ? 'scale-125 border-zinc-900 shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}

            <button
              onClick={clearCanvas}
              className="w-7 h-7 rounded-lg bg-red-50 text-red-700 border border-red-200 flex items-center justify-center hover:bg-red-100 transition"
              title="Tozalash"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>

      <div className="w-px h-4 bg-zinc-200" />

      {/* Fullscreen Button */}
      <button
        onClick={toggleFullscreen}
        className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-700 border border-zinc-200 flex items-center justify-center hover:bg-zinc-200 transition"
        title="Butun Ekran Rejimi"
      >
        {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
      </button>
    </div>
  );
}
