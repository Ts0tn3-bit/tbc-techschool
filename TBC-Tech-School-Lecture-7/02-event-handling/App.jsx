import React from 'react';
import ClickEvents from './components/ClickEvents.jsx';
import MouseEvents from './components/MouseEvents.jsx';
import KeyboardEvents from './components/KeyboardEvents.jsx';
import PreventDefaultDemo from './components/PreventDefaultDemo.jsx';

/**
 * თემა 2: ივენთების მართვა React-ში (Event Handling)
 * გასაშვები მთავარი კომპონენტი (App.jsx)
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full mb-3 uppercase tracking-wider">
            TBC Tech School • Lecture 3
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            თემა 2: ივენთების მართვა React-ში (Event Handling)
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            გავიგოთ როგორ მუშაობს React-ის <code className="bg-slate-200 px-1 py-0.5 rounded text-indigo-700 font-mono">SyntheticEvent</code> სისტემა,
            როგორ გადავცეთ პარამეტრები, გავაკონტროლოთ Bubbling და გავაუქმოთ ნაგულისხმევი ქცევები.
          </p>
        </header>

        {/* კომპონენტების გრიდი */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ClickEvents />
          <MouseEvents />
          <KeyboardEvents />
          <PreventDefaultDemo />
        </div>

        {/* ლექტორის რჩევები */}
        <footer className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-800 text-base mb-3 flex items-center gap-2">
            <span className="text-indigo-600">⚡</span> ლექტორის შეჯამება Event Handling-ზე:
          </h4>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>
              <strong className="text-slate-800">CamelCase დასახელება:</strong> React-ში ვიყენებთ <code className="font-mono bg-slate-100 px-1">onClick</code>, <code className="font-mono bg-slate-100 px-1">onChange</code>, <code className="font-mono bg-slate-100 px-1">onKeyDown</code> (და არა HTML-ის მსგავსად onclick-ს).
            </li>
            <li>
              <strong className="text-slate-800">ფუნქციის გადაცემა და არა გამოძახება:</strong> გადავცემთ რეფერენსს <code className="font-mono bg-slate-100 px-1">onClick={'{handleClick}'}</code> ან ისრიან ფუნქციას <code className="font-mono bg-slate-100 px-1">onClick={'{(e) => handleClick(id)}'}</code>. არ დაწეროთ <code className="font-mono bg-slate-100 px-1">onClick={'{handleClick()}'}</code>, რადგან რენდერისას მყისიერად გაეშვება!
            </li>
            <li>
              <strong className="text-slate-800">SyntheticEvent:</strong> React-ის ივენთი არის wrapper ნამდვილ ბრაუზერის ივენთზე, რომელიც ყველა ბრაუზერში ერთნაირად მუშაობს.
            </li>
            <li>
              <strong className="text-slate-800">e.stopPropagation() vs e.preventDefault():</strong> პირველი აჩერებს მოვლენის მშობელზე ასვლას (Bubbling), ხოლო მეორე თიშავს ბრაუზერის სტანდარტულ ქცევას (გადამისამართება, ფორმის გაგზავნა და გვერდის გადატვირთვა).
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

