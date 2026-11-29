import React, { useState } from 'react';

/**
 * ToggleTheme კომპონენტი - Boolean State-ის მართვა.
 * განხილული საკითხები:
 * 1. ლოგიკური მნიშვნელობის (true/false) შეცვლა (toggle: !prev).
 * 2. პირობითი რენდერინგი (conditional rendering) და კლასების დინამიური მართვა.
 */
export default function ToggleTheme() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">2. Boolean State (Toggle)</h3>
        <p className="text-sm text-slate-500 mb-4">
          ლოგიკური ცვლადის (true / false) მართვა და პირობითი რენდერინგი.
        </p>

        {/* თემის გადამრთველი ბარათი */}
        <div
          className={`p-5 rounded-xl border transition-all duration-300 ${isDarkMode
            ? 'bg-slate-900 border-slate-700 text-white'
            : 'bg-amber-50/60 border-amber-200 text-slate-800'
            }`}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold text-sm">
              მიმდინარე რეჟიმი: {isDarkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </span>
            <button
              onClick={() => setIsDarkMode((prev) => !prev)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition shadow-sm ${isDarkMode
                ? 'bg-amber-400 text-slate-950 hover:bg-amber-300'
                : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
            >
              რეჟიმის შეცვლა
            </button>
          </div>
          <p className="text-xs opacity-80">
            {isDarkMode
              ? 'მუქი რეჟიმი აქტიურია. იდეალურია ღამის საათებში სამუშაოდ.'
              : 'ღია რეჟიმი აქტიურია. იდეალურია დღის სინათლეზე სამუშაოდ.'}
          </p>
        </div>

        {/* მეორე მაგალითი: ტექსტის დამალვა / გამოჩენა */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-600">საიდუმლო ინფორმაცია</span>
            <button
              onClick={() => setIsVisible((prev) => !prev)}
              className="text-xs font-semibold text-blue-600 hover:text-blue-700"
            >
              {isVisible ? 'დამალვა' : 'გამოჩენა'}
            </button>
          </div>

          {isVisible ? (
            <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-xs text-blue-800 animate-fadeIn">
              💡 React-ში State-ის შეცვლა იწვევს კომპონენტის ხელახალ რენდერს (Re-render).
            </div>
          ) : (
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-400 italic">
              ტექსტი დამალულია. დააჭირეთ „გამოჩენა“-ს სანახავად.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

