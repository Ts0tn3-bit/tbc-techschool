import React, { useState } from 'react';

/**
 * ClickEvents კომპონენტი - onClick ივენთი და Event Bubbling.
 * განხილული საკითხები:
 * 1. ივენთის ფუნქციის მიბმა (Reference vs Inline callback).
 * 2. პარამეტრების გადაცემა (Passing Arguments).
 * 3. SyntheticEvent ობიექტი (e).
 * 4. Event Bubbling და e.stopPropagation().
 */
export default function ClickEvents() {
  const [log, setLog] = useState('დააჭირეთ ღილაკებს მოქმედების სანახავად');
  const [bubbleMessage, setBubbleMessage] = useState('');

  // მარტივი კლიკი (Event Object-ის მიღება)
  const handleSimpleClick = (e) => {
    setLog(`დაფიქსირდა კლიკი! ტიპი: ${e.type}, სამიზნე თეგი: ${e.target.tagName}`);
  };

  // პარამეტრიანი ფუნქცია
  const handleParamClick = (name, role) => {
    setLog(`მომხმარებელი: ${name} (${role}) არჩეულია.`);
  };

  // Event Bubbling-ის დემონსტრირება
  const handleParentClick = () => {
    setBubbleMessage('🔴 მშობელი კონტეინერის კლიკი შესრულდა (Bubbling)!');
  };

  const handleChildWithPropagation = (e) => {
    setBubbleMessage('🟢 შვილი ღილაკი დაჭერილია (შეჩერების გარეშე - გავრცელდა მშობელზეც)');
  };

  const handleChildStopPropagation = (e) => {
    e.stopPropagation(); // აჩერებს მოვლენის გავრცელებას ზედა იერარქიაზე
    setBubbleMessage('🛡️ e.stopPropagation() ამოქმედდა: მშობლის კლიკი აღარ გაეშვა!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">1. Click Events & Bubbling</h3>
      <p className="text-sm text-slate-500 mb-4">
        <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onClick</code>, არგუმენტების გადაცემა და <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">e.stopPropagation()</code>.
      </p>

      {/* ჟურნალი (Logger) */}
      <div className="mb-4 p-3 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl shadow-inner min-h-[44px] flex items-center">
        {log}
      </div>

      {/* ღილაკები */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={handleSimpleClick}
          className="px-3.5 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold hover:bg-blue-700 transition"
        >
          მარტივი კლიკი (e)
        </button>

        <button
          onClick={() => handleParamClick('ანი', 'Admin')}
          className="px-3.5 py-2 bg-indigo-600 text-white rounded-lg text-xs font-semibold hover:bg-indigo-700 transition"
        >
          არგუმენტით: ანი (Admin)
        </button>

        <button
          onClick={() => handleParamClick('ლუკა', 'Student')}
          className="px-3.5 py-2 bg-slate-800 text-white rounded-lg text-xs font-semibold hover:bg-slate-900 transition"
        >
          არგუმენტით: ლუკა (Student)
        </button>
      </div>

      {/* Event Bubbling დემო */}
      <div className="pt-4 border-t border-slate-100">
        <span className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
          Event Bubbling & Stop Propagation:
        </span>

        {/* მშობელი ყუთი */}
        <div
          onClick={handleParentClick}
          className="p-4 bg-amber-50 border-2 border-dashed border-amber-300 rounded-xl cursor-pointer hover:bg-amber-100/70 transition"
        >
          <p className="text-xs font-bold text-amber-900 mb-2">
            📦 მშობელი ბლოკი (Click Me)
          </p>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleChildWithPropagation}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              შვილი (ჩვეულებრივი)
            </button>

            <button
              onClick={handleChildStopPropagation}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              შვილი (e.stopPropagation)
            </button>
          </div>
        </div>

        {bubbleMessage && (
          <p className="mt-2 text-xs font-medium text-slate-700 bg-slate-100 p-2 rounded-lg">
            {bubbleMessage}
          </p>
        )}
      </div>
    </div>
  );
}

