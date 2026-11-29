import React, { useState, useEffect } from 'react';

/**
 * WindowListener კომპონენტი - გლობალური DOM ივენთების მოსმენა და მოხსნა.
 * განხილული საკითხები:
 * 1. window.addEventListener და window.removeEventListener.
 * 2. ეკრანის რეზოლუციის დინამიური გამოთვლა.
 */
export default function WindowListener() {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    // ივენთის მიბმა Mount-ისას
    window.addEventListener('resize', handleResize);

    // ივენთის მოხსნა Unmount-ისას (აუცილებელია!)
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getDeviceType = (width) => {
    if (width < 640) return { label: 'მობილური (Mobile)', color: 'text-amber-600 bg-amber-50' };
    if (width < 1024) return { label: 'ტაბლეტი (Tablet)', color: 'text-indigo-600 bg-indigo-50' };
    return { label: 'დესკტოპი (Desktop)', color: 'text-emerald-600 bg-emerald-50' };
  };

  const device = getDeviceType(windowSize.width);

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100 flex flex-col justify-between">
      <div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">4. Window Resize Listener</h3>
        <p className="text-sm text-slate-500 mb-4">
          <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">window.addEventListener</code>-ის მიბმა და მოხსნა Cleanup-ში.
        </p>

        {/* რეზოლუციის ბარათი */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-1">
            ბრაუზერის ფანჯრის ზომა
          </span>
          <div className="text-3xl font-extrabold text-slate-800 font-mono my-2">
            {windowSize.width} <span className="text-slate-400 font-normal">×</span> {windowSize.height}
            <span className="text-xs text-slate-500 font-normal ml-1">px</span>
          </div>

          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${device.color}`}>
            {device.label}
          </span>
        </div>
      </div>

      <div className="mt-4 p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-xs text-amber-900">
        ⚠️ <strong className="font-semibold">ოქროს წესი:</strong> თუ <code className="bg-amber-100 px-1 rounded font-mono">useEffect</code>-ში ამატებთ Event Listener-ს, ყოველთვის მოხსენით ის cleanup ფუნქციაში!
      </div>
    </div>
  );
}

