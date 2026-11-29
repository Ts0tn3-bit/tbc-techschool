import React, { useState } from 'react';

/**
 * CheckboxesAndSelect კომპონენტი - სხვადასხვა ტიპის ფორმის კონტროლები.
 * განხილული საკითხები:
 * 1. Select Dropdown (ჩამოსაშლელი მენიუ).
 * 2. Checkbox და e.target.checked ატრიბუტი.
 * 3. Radio Buttons (რადიო ღილაკები) ჯგუფში.
 */
export default function CheckboxesAndSelect() {
  const [track, setTrack] = useState('fullstack');
  const [level, setLevel] = useState('beginner');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">4. Select, Radio & Checkbox</h3>
        <p className="text-sm text-slate-500 mb-4">
          არატექსტური კონტროლები: <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">select</code>,{' '}
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">radio</code> და{' '}
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">checked</code>.
        </p>

        {/* Select Dropdown */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            მიმართულების არჩევა (Select):
          </label>
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white focus:ring-2 focus:ring-purple-500 outline-none"
          >
            <option value="fullstack">Full Stack Development (TBC)</option>
            <option value="frontend">Frontend (React & Next.js)</option>
            <option value="backend">Backend (Node.js & Go)</option>
            <option value="devops">DevOps & Cloud</option>
          </select>
        </div>

        {/* Radio Buttons */}
        <div className="mb-4">
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            დონე (Radio Buttons):
          </label>
          <div className="flex gap-4">
            {[
              { id: 'beginner', label: 'დამწყები' },
              { id: 'intermediate', label: 'საშუალო' },
              { id: 'advanced', label: 'გამოცდილი' },
            ].map((item) => (
              <label key={item.id} className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="radio"
                  name="level"
                  value={item.id}
                  checked={level === item.id}
                  onChange={(e) => setLevel(e.target.value)}
                  className="text-purple-600 focus:ring-0"
                />
                {item.label}
              </label>
            ))}
          </div>
        </div>

        {/* Checkboxes */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)} // ყურადღება: e.target.checked!
              className="rounded text-purple-600 focus:ring-0"
            />
            ვეთანხმები წესებს და პირობებს
          </label>

          <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={(e) => setNotifications(e.target.checked)}
              className="rounded text-purple-600 focus:ring-0"
            />
            შეტყობინებების მიღება ელ-ფოსტაზე
          </label>
        </div>
      </div>

      {/* არჩევანის რეზიუმე */}
      <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-600">
        არჩეულია: <strong className="text-slate-800">{track}</strong> | დონე: <strong className="text-slate-800">{level}</strong> | წესები:{' '}
        <span className={agreeTerms ? 'text-emerald-600 font-bold' : 'text-rose-500 font-bold'}>
          {agreeTerms ? 'მიღებულია' : 'არაა მიღებული'}
        </span>
      </div>
    </div>
  );
}

