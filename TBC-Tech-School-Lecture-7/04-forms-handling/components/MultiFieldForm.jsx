import React, { useState } from 'react';

/**
 * MultiFieldForm კომპონენტი - მრავალველიანი ფორმის მართვა ერთი State-ით.
 * განხილული საკითხები:
 * 1. ერთიანი State ობიექტი მრავალი ველისთვის.
 * 2. უნივერსალური handleChange ფუნქცია [name]: value სინტაქსით.
 * 3. ველების დინამიური განახლება.
 */
export default function MultiFieldForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  // უნივერსალური ფუნქცია ყველა ტექსტური ველისთვის
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">2. ერთიანი State მრავალი ველისთვის</h3>
      <p className="text-sm text-slate-500 mb-4">
        ყველა ველისთვის ცალკეული useState-ის ნაცვლად ერთიანი ობიექტი და <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">[e.target.name]</code>.
      </p>

      {/* ფორმის ველები */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">სახელი:</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            placeholder="თორნიკე"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">გვარი:</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            placeholder="ჯავახიშვილი"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">ელ-ფოსტა:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="tornike@example.com"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">ტელეფონი:</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="599 00 00 00"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>
      </div>

      {/* State Preview (JSON) */}
      <div className="p-3 bg-slate-900 rounded-xl mb-4">
        <span className="text-[11px] font-mono text-purple-300 block mb-1">// formData State Object:</span>
        <pre className="text-emerald-400 font-mono text-xs overflow-x-auto">
          {JSON.stringify(formData, null, 2)}
        </pre>
      </div>

      <button
        onClick={handleReset}
        className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-xs font-semibold transition"
      >
        ფორმის გასუფთავება
      </button>
    </div>
  );
}

