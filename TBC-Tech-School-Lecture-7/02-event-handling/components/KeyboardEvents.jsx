import React, { useState } from 'react';

/**
 * KeyboardEvents კომპონენტი - კლავიატურის მოვლენები React-ში.
 * განხილული საკითხები:
 * 1. onKeyDown და onKeyUp.
 * 2. კლავიშის ამოცნობა (e.key, e.code).
 * 3. Enter და Escape კლავიშების დამუშავება.
 */
export default function KeyboardEvents() {
  const [pressedKey, setPressedKey] = useState(null);
  const [messages, setMessages] = useState(['დაწერეთ რამე და დააჭირეთ Enter-ს...']);
  const [currentInput, setCurrentInput] = useState('');

  const handleKeyDown = (e) => {
    setPressedKey({
      key: e.key,
      code: e.code,
      altKey: e.altKey,
      ctrlKey: e.ctrlKey,
      shiftKey: e.shiftKey,
    });

    // Enter კლავიშზე შეტყობინების დამატება
    if (e.key === 'Enter' && currentInput.trim()) {
      setMessages((prev) => [...prev, `💬 ${currentInput.trim()}`]);
      setCurrentInput('');
    }

    // Escape კლავიშზე გასუფთავება
    if (e.key === 'Escape') {
      setCurrentInput('');
      setMessages(['ეკრანი გასუფთავდა (Escape)']);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">3. Keyboard Events (კლავიატურა)</h3>
      <p className="text-sm text-slate-500 mb-4">
        <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onKeyDown</code>,{' '}
        <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">e.key</code> და ცხელი კლავიშები (Enter, Escape).
      </p>

      {/* ინფუთი */}
      <div className="mb-4">
        <input
          type="text"
          value={currentInput}
          onChange={(e) => setCurrentInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="აკრიფეთ აქ (Enter გაგზავნა / Esc გასუფთავება)..."
          className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* ბოლო დაჭერილი კლავიშის ინფო */}
      <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 mb-4">
        <span className="font-semibold text-slate-700 block mb-1">ბოლო დაჭერილი კლავიში:</span>
        {pressedKey ? (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="px-2 py-1 bg-white border border-slate-300 rounded font-mono font-bold text-indigo-600">
              {pressedKey.key === ' ' ? 'Space' : pressedKey.key}
            </span>
            <span className="text-slate-400">Code: {pressedKey.code}</span>
            {pressedKey.shiftKey && <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">Shift</span>}
            {pressedKey.ctrlKey && <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">Ctrl</span>}
            {pressedKey.altKey && <span className="bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">Alt</span>}
          </div>
        ) : (
          <span className="text-slate-400 italic">არცერთი ღილაკი არ დაჭერილა</span>
        )}
      </div>

      {/* შეტყობინებების ლოგი */}
      <div className="max-h-28 overflow-y-auto space-y-1 p-2 bg-slate-900 text-slate-100 rounded-xl text-xs font-mono">
        {messages.slice(-4).map((msg, idx) => (
          <div key={idx} className="truncate">
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}

