import React, { useState, useEffect } from 'react';

/**
 * DataFetcher კომპონენტი - ასინქრონული მონაცემების წამოღება (Data Fetching) useEffect-ში.
 * განხილული საკითხები:
 * 1. Loading, Error და Data state-ების მართვა.
 * 2. კატეგორიის ცვლილებაზე დამოკიდებულება ([category] in dependency array).
 */
export default function DataFetcher() {
  const [category, setCategory] = useState('courses');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  // მონაცემთა იმიტაცია კატეგორიების მიხედვით
  const mockDatabase = {
    courses: [
      { id: 1, title: 'React Core & Hooks', instructor: 'თიბისი აკადემია', duration: '4 კვირა' },
      { id: 2, title: 'Node.js & Express API', instructor: 'თიბისი აკადემია', duration: '5 კვირა' },
    ],
    students: [
      { id: 1, title: 'ანა მაისურაძე', instructor: 'სტუდენტი', duration: 'GPA: 3.9' },
      { id: 2, title: 'დავით კაპანაძე', instructor: 'სტუდენტი', duration: 'GPA: 4.0' },
    ],
    mentors: [
      { id: 1, title: 'ნიკოლოზ გიორგაძე', instructor: 'Lead Mentor', duration: '5+ წელი' },
      { id: 2, title: 'სალომე წიკლაური', instructor: 'Senior Mentor', duration: '4+ წელი' },
    ],
  };

  useEffect(() => {
    // ასინქრონული წამოღების სიმულაცია
    let isCancelled = false;
    setLoading(true);

    const timer = setTimeout(() => {
      if (!isCancelled) {
        setData(mockDatabase[category] || []);
        setLoading(false);
      }
    }, 600); // 600ms latency სიმულაცია

    // Cleanup: თუ მომხმარებელმა კატეგორია სწრაფად გადართო
    return () => {
      isCancelled = true;
      clearTimeout(timer);
    };
  }, [category]); // ეშვება კატეგორიის შეცვლისას

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">3. Data Fetching (მონაცემთა ჩატვირთვა)</h3>
      <p className="text-sm text-slate-500 mb-4">
        ასინქრონული მონაცემების მიღება და ჩატვირთვის ინდიკატორი (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">isLoading</code>).
      </p>

      {/* კატეგორიის არჩევა */}
      <div className="flex gap-2 mb-4">
        {[
          { key: 'courses', label: 'კურსები' },
          { key: 'students', label: 'სტუდენტები' },
          { key: 'mentors', label: 'მენტორები' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setCategory(item.key)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
              category === item.key
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* შედეგის ჩვენება */}
      <div className="min-h-[140px] flex flex-col justify-center">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-blue-600 font-semibold text-xs">
            <svg className="animate-spin h-5 w-5 text-blue-600" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
            </svg>
            მონაცემები იტვირთება...
          </div>
        ) : (
          <div className="space-y-2">
            {data.map((item) => (
              <div
                key={item.id}
                className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between"
              >
                <div>
                  <h5 className="font-bold text-xs text-slate-800">{item.title}</h5>
                  <p className="text-[11px] text-slate-500">{item.instructor}</p>
                </div>
                <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                  {item.duration}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

