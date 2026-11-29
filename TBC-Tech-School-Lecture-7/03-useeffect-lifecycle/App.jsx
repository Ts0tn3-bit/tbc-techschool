import React from 'react';
import LifecycleDemo from './components/LifecycleDemo.jsx';
import Timer from './components/Timer.jsx';
import DataFetcher from './components/DataFetcher.jsx';
import WindowListener from './components/WindowListener.jsx';

/**
 * თემა 3: გვერდის სიცოცხლის ციკლი და ეფექტები (useEffect)
 * გასაშვები მთავარი კომპონენტი (App.jsx)
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full mb-3 uppercase tracking-wider">
            TBC Tech School • Lecture 3
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            თემა 3: სიცოცხლის ციკლი და ეფექტები (useEffect)
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            გავიგოთ Side Effect-ების (API გამოძახებები, ტაიმერები, DOM ივენთები) მართვა,
            დამოკიდებულებების მასივი (<code className="bg-slate-200 px-1 py-0.5 rounded text-emerald-700 font-mono">[]</code>) და Cleanup ფუნქციის მნიშვნელობა.
          </p>
        </header>

        {/* კომპონენტების გრიდი */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <LifecycleDemo />
          <Timer />
          <DataFetcher />
          <WindowListener />
        </div>

        {/* ლექტორის შეჯამება */}
        <footer className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-800 text-base mb-3 flex items-center gap-2">
            <span className="text-emerald-600">🔄</span> ლექტორის შეჯამება useEffect-ზე:
          </h4>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>
              <strong className="text-slate-800">დამოკიდებულებების გარეშე <code className="font-mono bg-slate-100 px-1">useEffect(fn)</code>:</strong> ეშვება ყოველი რენდერის შემდეგ (იშვიათად გამოიყენება).
            </li>
            <li>
              <strong className="text-slate-800">ცარიელი მასივით <code className="font-mono bg-slate-100 px-1">useEffect(fn, [])</code>:</strong> ეშვება მხოლოდ ერთხელ კომპონენტის გამოჩენისას (Mount).
            </li>
            <li>
              <strong className="text-slate-800">ცვლადებით <code className="font-mono bg-slate-100 px-1">useEffect(fn, [id, query])</code>:</strong> ეშვება Mount-ის დროს და ყოველთვის, როცა ჩამოთვლილი მნიშვნელობებიდან რომელიმე შეიცვლება (Update).
            </li>
            <li>
              <strong className="text-slate-800">Cleanup ფუნქცია (<code className="font-mono bg-slate-100 px-1">return () =&gt; ...</code>):</strong> გამოიყენება ტაიმერების, event listener-ების და ქსელური კავშირების გასათიშად, როცა კომპონენტი იშლება ან ეფექტი ხელახლა ეშვება.
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

