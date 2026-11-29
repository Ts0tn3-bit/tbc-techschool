import React, { useState } from 'react';

/**
 * ControlledInput კომპონენტი - მართვადი ინფუთი (Controlled Component).
 * განხილული საკითხები:
 * 1. რას ნიშნავს Controlled Component: ინფუთის მნიშვნელობა იმართება React State-ით.
 * 2. value და onChange ატრიბუტების ერთობლიობა.
 * 3. სიმბოლოების შეზღუდვა და მთვლელი.
 */
export default function ControlledInput() {
  const [username, setUsername] = useState('');
  const maxLength = 20;

  const handleChange = (e) => {
    // შეგვიძლია გავფილტროთ ან შევზღუდოთ შეყვანილი ტექსტი
    const val = e.target.value;
    if (val.length <= maxLength) {
      setUsername(val);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">1. Controlled Input (მართვადი ინფუთი)</h3>
        <p className="text-sm text-slate-500 mb-4">
          ინფუთის მნიშვნელობა (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">value</code>) პირდაპირ მიბმულია React-ის State-ზე.
        </p>

        {/* ინფუთი */}
        <div className="mb-4">
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            მომხმარებლის სახელი:
          </label>
          <input
            type="text"
            value={username}
            onChange={handleChange}
            placeholder="მაგ: giorgi123"
            className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
          />
          <div className="flex justify-between items-center mt-1.5 text-[11px] text-slate-500">
            <span>მხოლოდ 20 სიმბოლომდე</span>
            <span className={username.length === maxLength ? 'text-rose-500 font-bold' : ''}>
              {username.length}/{maxLength}
            </span>
          </div>
        </div>

        {/* პირდაპირი ასახვა State-იდან */}
        <div className="p-3 bg-purple-50/70 border border-purple-200 rounded-xl">
          <span className="text-xs font-semibold text-purple-900 block mb-1">
            React State-ის მიმდინარე მნიშვნელობა:
          </span>
          <p className="text-sm font-mono text-purple-700 font-bold break-all">
            {username ? `"${username}"` : <span className="text-purple-400 italic font-normal">ველი ცარიელია</span>}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
        <button
          onClick={() => setUsername('')}
          className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
        >
          ველის გასუფთავება
        </button>
      </div>
    </div>
  );
}

