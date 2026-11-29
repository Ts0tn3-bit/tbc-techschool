import React, { useState } from 'react';

/**
 * PreventDefaultDemo კომპონენტი - ნაგულისხმევი ქცევის გაუქმება (e.preventDefault).
 * განხილული საკითხები:
 * 1. რატომ გვჭირდება e.preventDefault() React-ში.
 * 2. ბმულზე (<a> თეგზე) გადასვლის შეჩერება.
 * 3. კონტექსტური მენიუს (მარჯვენა კლიკის) ჩანაცვლება custom მოქმედებით (onContextMenu).
 */
export default function PreventDefaultDemo() {
  const [notification, setNotification] = useState('');

  const handleLinkClick = (e) => {
    e.preventDefault(); // ხელს უშლის ბრაუზერს გვერდის გადატვირთვაში / გადასვლაში
    setNotification('🚫 e.preventDefault()-მა შეაჩერა Google-ზე გადასვლა!');
  };

  const handleContextMenu = (e) => {
    e.preventDefault(); // თიშავს ბრაუზერის სტანდარტულ მარჯვენა კლიკის მენიუს
    setNotification('🖱️ მარჯვენა კლიკის ნაგულისხმევი მენიუ გაუქმებულია!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">4. e.preventDefault() დემო</h3>
        <p className="text-sm text-slate-500 mb-4">
          ბრაუზერის ნაგულისხმევი მოქმედებების შეჩერება Single Page Application (SPA) ლოგიკის დასაცავად.
        </p>

        {/* ბმულის მაგალითი */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-4">
          <span className="block text-xs font-semibold text-slate-600 mb-2">
            ბმულის შეჩერება:
          </span>
          <a
            href="https://google.com"
            onClick={handleLinkClick}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 font-semibold rounded-lg text-xs transition"
          >
            გადასვლა Google-ზე (შეჩერებული) ↗
          </a>
        </div>

        {/* მარჯვენა კლიკის არეალი */}
        <div
          onContextMenu={handleContextMenu}
          className="p-6 bg-purple-50/60 border border-purple-200 rounded-xl text-center select-none cursor-pointer hover:bg-purple-100/50 transition"
        >
          <span className="text-2xl block mb-1">🖱️</span>
          <span className="text-xs font-bold text-purple-900 block">
            დააჭირეთ მაუსის მარჯვენა ღილაკს ამ ზონაში
          </span>
          <span className="text-[11px] text-purple-700">
            (სტანდარტული მენიუ არ გაიხსნება)
          </span>
        </div>
      </div>

      {notification && (
        <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-medium animate-fadeIn">
          {notification}
        </div>
      )}
    </div>
  );
}

