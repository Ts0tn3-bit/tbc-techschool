import React from 'react';
import Counter from './components/Counter.jsx';
import ToggleTheme from './components/ToggleTheme.jsx';
import UserProfile from './components/UserProfile.jsx';
import TodoList from './components/TodoList.jsx';

/**
 * თემა 1: კომპონენტის შიდა მდგომარეობა (useState)
 * გასაშვები მთავარი კომპონენტი (App.jsx)
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full mb-3 uppercase tracking-wider">
            TBC Tech School • Lecture 7
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            თემა 1: კომპონენტის შიდა მდგომარეობა (useState)
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            ამ ნაწილში განვიხილავთ React-ის ფუნდამენტურ ჰუკს — <code className="bg-slate-200 px-1 py-0.5 rounded text-blue-700 font-mono">useState</code>,
            რომელიც გამოიყენება კომპონენტის შიდა დინამიური მონაცემების სამართავად.
          </p>
        </header>

        {/* კომპონენტების გრიდი */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Counter />
          <ToggleTheme />
          <UserProfile />
          <TodoList />
        </div>

        {/* ლექტორის რჩევები (Key Takeaways) */}
        <footer className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-800 text-base mb-3 flex items-center gap-2">
            <span className="text-blue-600">📌</span> ლექტორის შეჯამება useState-ზე:
          </h4>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>
              <strong className="text-slate-800">State-ის შეცვლა იწვევს Re-render-ს:</strong> ყოველ ჯერზე, როდესაც <code className="font-mono bg-slate-100 px-1">setState</code> გამოიძახება, React თავიდან არენდერებს კომპონენტს.
            </li>
            <li>
              <strong className="text-slate-800">არასოდეს განაახლოთ პირდაპირ (No direct mutation):</strong> გამოიყენეთ <code className="font-mono bg-slate-100 px-1">setCount(newValue)</code> და არა <code className="font-mono bg-slate-100 px-1">count = newValue</code>.
            </li>
            <li>
              <strong className="text-slate-800">ობიექტები და მასივები:</strong> გამოიყენეთ Spread ოპერატორი (<code className="font-mono bg-slate-100 px-1">...prev</code>), რათა არ დაკარგოთ არსებული ველები.
            </li>
            <li>
              <strong className="text-slate-800">წინა მნიშვნელობაზე დამოკიდებულება:</strong> გამოიყენეთ Callback სინტაქსი (<code className="font-mono bg-slate-100 px-1">setCount(prev =&gt; prev + 1)</code>).
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

