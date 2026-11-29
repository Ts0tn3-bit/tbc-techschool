import React, { useState, useEffect } from 'react';

/**
 * TimerClock - შიდა კომპონენტი, რომელიც იყენებს setInterval-ს და Cleanup ფუნქციას
 */
function TimerClock() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // ეშვება Mount-ის დროს
    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    // CLEANUP FUNCTION (გასუფთავების ფუნქცია)
    // აუცილებელია მეხსიერების გაჟონვის (Memory Leak) თავიდან ასაცილებლად!
    return () => {
      clearInterval(intervalId);
    };
  }, []); // ცარიელი მასივი = მხოლოდ ერთხელ ინიციალიზდება

  return (
    <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-center">
      <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider block mb-1">
        აქტიური ტაიმერი (Interval ჩართულია)
      </span>
      <div className="text-4xl font-extrabold text-emerald-600 font-mono">
        {seconds} <span className="text-sm font-medium">წამი</span>
      </div>
      <p className="text-[11px] text-emerald-700 mt-2">
        დამალვისას (Unmount) გაეშვება <code className="bg-emerald-100 px-1 rounded">clearInterval()</code>
      </p>
    </div>
  );
}

/**
 * Timer კომპონენტი - ტაიმერი და Cleanup ფუნქციის დემონსტრაცია.
 */
export default function Timer() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">2. Timer & Cleanup Function</h3>
        <p className="text-sm text-slate-500 mb-4">
          როგორ გავასუფთავოთ ინტერვალები (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">clearInterval</code>), რათა ავირიდოთ Memory Leak.
        </p>

        <div className="mb-4">
          {showTimer ? (
            <TimerClock />
          ) : (
            <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-center">
              <span className="text-xs font-semibold text-rose-800 block mb-1">
                ტაიმერი გათიშულია (Unmounted)
              </span>
              <p className="text-xs text-rose-600">
                Cleanup ფუნქციამ წარმატებით გაასუფთავა ინტერვალი. მეხსიერება დაცულია.
              </p>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={() => setShowTimer((prev) => !prev)}
        className={`w-full py-2.5 rounded-xl text-xs font-bold transition shadow-sm ${showTimer
          ? 'bg-rose-500 hover:bg-rose-600 text-white'
          : 'bg-emerald-600 hover:bg-emerald-700 text-white'
          }`}
      >
        {showTimer ? 'ტაიმერის კომპონენტის წაშლა (Unmount)' : 'ტაიმერის კომპონენტის ჩატვირთვა (Mount)'}
      </button>
    </div>
  );
}

