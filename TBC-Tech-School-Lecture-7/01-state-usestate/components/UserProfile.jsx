import React, { useState } from 'react';

/**
 * UserProfile კომპონენტი - ობიექტის (Object) მართვა State-ში.
 * განხილული საკითხები:
 * 1. Immutability (უცვლელობის პრინციპი): არასოდეს შევცვალოთ state პირდაპირ (state.name = ...❌).
 * 2. Spread ოპერატორის (...) გამოყენება ობიექტის ასლის შესაქმნელად.
 */
export default function UserProfile() {
  const [user, setUser] = useState({
    firstName: 'გიორგი',
    lastName: 'ბერიძე',
    role: 'Frontend Developer',
    status: 'Active',
  });

  const handleFieldChange = (key, value) => {
    setUser((prev) => ({
      ...prev, // ვაკოპირებთ არსებულ ველებს
      [key]: value, // ვანახლებთ კონკრეტულ ველს
    }));
  };

  const toggleStatus = () => {
    setUser((prev) => ({
      ...prev,
      status: prev.status === 'Active' ? 'On Leave' : 'Active',
    }));
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">3. Object State (Immutability)</h3>
      <p className="text-sm text-slate-500 mb-4">
        ობიექტის ველების განახლება Spread ოპერატორის (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">...prev</code>) დახმარებით.
      </p>

      {/* მომხმარებლის ბარათი */}
      <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-bold text-slate-800 text-lg">
              {user.firstName} {user.lastName}
            </h4>
            <p className="text-xs text-slate-500 font-medium">{user.role}</p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${user.status === 'Active'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-700'
              }`}
          >
            {user.status}
          </span>
        </div>
      </div>

      {/* რედაქტირების ველები */}
      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">სახელი:</label>
          <input
            type="text"
            value={user.firstName}
            onChange={(e) => handleFieldChange('firstName', e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">გვარი:</label>
          <input
            type="text"
            value={user.lastName}
            onChange={(e) => handleFieldChange('lastName', e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">პოზიცია:</label>
          <input
            type="text"
            value={user.role}
            onChange={(e) => handleFieldChange('role', e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          onClick={toggleStatus}
          className="w-full py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold transition"
        >
          სტატუსის შეცვლა ({user.status === 'Active' ? 'გადაყვანა შვებულებაში' : 'აქტივაცია'})
        </button>
      </div>
    </div>
  );
}

