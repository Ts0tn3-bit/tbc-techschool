import React, { useState } from 'react';

/**
 * MouseEvents კომპონენტი - მაუსის მოვლენები React-ში.
 * განხილული საკითხები:
 * 1. onMouseEnter და onMouseLeave.
 * 2. onMouseMove და კოორდინატების გამოთვლა (e.nativeEvent.offsetX / e.clientX).
 */
export default function MouseEvents() {
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    // ვითვლით კოორდინატებს ბლოკის შიგნით
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setCoords({ x, y });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">2. Mouse Events (მაუსის მოვლენები)</h3>
        <p className="text-sm text-slate-500 mb-4">
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onMouseEnter</code>,{' '}
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onMouseLeave</code> და{' '}
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onMouseMove</code>.
        </p>

        {/* ინტერაქტიული არეალი */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => {
            setIsHovered(false);
            setCoords({ x: 0, y: 0 });
          }}
          onMouseMove={handleMouseMove}
          className={`h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center transition-all duration-200 cursor-crosshair select-none relative overflow-hidden ${
            isHovered
              ? 'bg-blue-50/70 border-blue-400 shadow-md scale-[1.01]'
              : 'bg-slate-50 border-slate-300'
          }`}
        >
          {isHovered && (
            <div
              className="absolute w-12 h-12 rounded-full bg-blue-300/30 blur-md pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
              style={{ left: `${coords.x}px`, top: `${coords.y}px` }}
            />
          )}

          <span className="text-2xl mb-1">{isHovered ? '🎯' : '🖱️'}</span>
          <span className="text-xs font-bold text-slate-700">
            {isHovered ? 'მაუსი ობიექტის შიგნითაა!' : 'შემოიტანეთ კურსორი აქ'}
          </span>
          <span className="text-[11px] text-slate-500 mt-1">
            კოორდინატები: X: <strong className="text-blue-600">{coords.x}px</strong>, Y:{' '}
            <strong className="text-blue-600">{coords.y}px</strong>
          </span>
        </div>
      </div>

      <div className="mt-4 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 border border-slate-100">
        💡 <strong className="text-slate-700">შენიშვნა:</strong> React-ის მოვლენები SyntheticEvent-ია,
        რომელიც უზრუნველყოფს კროს-ბრაუზერულ სტაბილურობას.
      </div>
    </div>
  );
}

