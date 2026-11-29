import React, { useState, useEffect } from 'react';

/**
 * LifecycleDemo კომპონენტი - useEffect-ის სამი ძირითადი სახეობა.
 * 1. დამოკიდებულების გარეშე: ეშვება ყოველ რენდერზე.
 * 2. ცარიელი მასივით []: ეშვება მხოლოდ ერთხელ (Mount-ისას).
 * 3. დამოკიდებულებების მასივით [count]: ეშვება როდესაც count იცვლება.
 */
export default function LifecycleDemo() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState('');
  const [logs, setLogs] = useState([]);

  const addLog = (message) => {
    const time = new Date().toLocaleTimeString();
    setLogs((prev) => [`[${time}] ${message}`, ...prev.slice(0, 5)]);
  };

  // 1. ცარიელი მასივი [] -> მხოლოდ Mount (ჩატვირთვა)
  useEffect(() => {
    addLog('🟢 Mount: კომპონენტი პირველად ჩაიტვირთა ეკრანზე!');
    return () => {
      // გაეშვება მხოლოდ კომპონენტის წაშლისას
    };
  }, []);

  // 2. დამოკიდებულებით [count] -> მხოლოდ მაშინ როცა count იცვლება
  useEffect(() => {
    if (count > 0) {
      addLog(`🟡 Update: count შეიცვალა -> ${count}`);
    }
  }, [count]);
  useEffect(() => {
    if (text.length != 0) {
      addLog("text შეიცვალა")
    }
  }, [text])

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">1. Lifecycle ფაზები და Dependency Array</h3>
      <p className="text-sm text-slate-500 mb-4">
        როგორ მართავს <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">useEffect</code> კომპონენტის სიცოცხლის ციკლს (Mount, Update, Unmount).
      </p>

      {/* ინტერაქტიული სამართავები */}
      <div className="space-y-4 mb-4">
        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
          <div>
            <span className="text-xs font-bold text-slate-700 block">Count (useEffect დამოკიდებულია მასზე):</span>
            <span className="text-lg font-extrabold text-blue-600">{count}</span>
          </div>
          <button
            onClick={() => setCount((c) => c + 1)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            Count-ის გაზრდა
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            ტექსტი (useEffect მასზე არ არის დამოკიდებული):
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="აკრიფეთ აქ (count-ის ეფექტი არ გაეშვება)..."
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* ეფექტების ლოგები */}
      <div>
        <span className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
          ეფექტების ლოგი (Live Log):
        </span>
        <div className="p-3 bg-slate-900 rounded-xl text-xs font-mono space-y-1 min-h-[100px]">
          {logs.map((log, index) => (
            <div key={index} className="text-slate-200 truncate">
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

