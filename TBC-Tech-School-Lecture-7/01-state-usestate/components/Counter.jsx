import React, { useState } from 'react';

/**
 * Counter კომპონენტი - კომპონენტის შიდა მდგომარეობის (useState) საბაზისო მაგალითი.
 * განხილული საკითხები:
 * 1. useState ჰუკის დეკლარაცია და საწყისი მნიშვნელობა.
 * 2. მნიშვნელობის შეცვლა (setter ფუნქცია).
 * 3. Functional updates (წინა მდგომარეობაზე დაყრდნობით განახლება): prev => prev + 1
 */

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => {
    // რეკომენდებული პრაქტიკა: წინა მდგომარეობის გამოყენება (callback syntax)
    setCount((prev) => prev + step);
  };

  const decrement = () => {
    setCount((prev) => prev - step);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">1. Counter (მთვლელი)</h3>
      <p className="text-sm text-slate-500 mb-4">
        მარტივი რიცხვითი state-ის მართვა და functional update-ის გამოყენება.
      </p>

      {/* შედეგის ჩვენება */}
      <div className="flex items-center justify-center my-6">
        <div className={`text-5xl font-extrabold transition-transform duration-200 ${count > 0 ? 'text-emerald-600' : count < 0 ? 'text-rose-600' : 'text-slate-700'
          }`}>
          {count}
        </div>
      </div>

      {/* ბიჯის (Step) კონტროლი */}
      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="text-xs font-semibold text-slate-600 uppercase tracking-wider">ბიჯი (Step):</span>
        {[1, 5, 10].map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition ${step === s
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
          >
            +{s}
          </button>
        ))}
      </div>

      {/* მოქმედების ღილაკები */}
      <div className="flex items-center justify-center gap-3">
        <button
          onClick={decrement}
          className="px-5 py-2.5 rounded-xl bg-rose-50 text-rose-600 font-semibold hover:bg-rose-100 active:scale-95 transition"
        >
          -{step}
        </button>
        <button
          onClick={reset}
          className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-600 font-semibold hover:bg-slate-200 active:scale-95 transition"
        >
          Reset
        </button>
        <button
          onClick={increment}
          className="px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-600 font-semibold hover:bg-emerald-100 active:scale-95 transition"
        >
          +{step}
        </button>
      </div>
    </div>
  );
}

