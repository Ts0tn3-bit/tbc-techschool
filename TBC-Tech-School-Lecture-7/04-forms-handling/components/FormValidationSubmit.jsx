import React, { useState } from 'react';

/**
 * FormValidationSubmit კომპონენტი - ფორმის გაგზავნა და ვალიდაცია.
 * განხილული საკითხები:
 * 1. onSubmit ივენთი და e.preventDefault().
 * 2. ველების ვალიდაცია (სავალდებულოობა, ელ-ფოსტის სისწორე, პაროლის სიგრძე).
 * 3. ერორების ობიექტის მართვა და შეტყობინებები.
 * 4. წარმატებული გაგზავნის მდგომარეობა (Success state).
 */
export default function FormValidationSubmit() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};

    // ელ-ფოსტის ვალიდაცია
    if (!formData.email.trim()) {
      newErrors.email = 'ელ-ფოსტის შეყვანა სავალდებულოა!';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'არასწორი ელ-ფოსტის ფორმატი!';
    }

    // პაროლის ვალიდაცია
    if (!formData.password) {
      newErrors.password = 'პაროლის შეყვანა სავალდებულოა!';
    } else if (formData.password.length < 6) {
      newErrors.password = 'პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან!';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // ვაჩერებთ გვერდის გადატვირთვას!
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSubmitted(false);
    } else {
      setErrors({});
      setIsSubmitted(true);
      // აქ გაიგზავნებოდა მონაცემები Backend API-ზე
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">3. Form Submit & Validation</h3>
      <p className="text-sm text-slate-500 mb-4">
        <code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">onSubmit</code> ივენთი, ვალიდაციის ლოგიკა და შეცდომების მართვა.
      </p>

      {isSubmitted ? (
        <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center animate-fadeIn">
          <span className="text-3xl block mb-2">🎉</span>
          <h4 className="font-bold text-emerald-800 text-sm mb-1">ავტორიზაცია წარმატებით შესრულდა!</h4>
          <p className="text-xs text-emerald-600 mb-4">მონაცემები ვალიდურია და გადაცემულია სერვერისთვის.</p>
          <button
            onClick={() => {
              setIsSubmitted(false);
              setFormData({ email: '', password: '' });
            }}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition"
          >
            თავიდან ცდა
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">ელ-ფოსტა:</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="user@tbc.ge"
              className={`w-full px-3 py-2 border rounded-lg text-xs outline-none transition ${
                errors.email
                  ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-300'
                  : 'border-slate-200 focus:ring-2 focus:ring-purple-500'
              }`}
            />
            {errors.email && <p className="text-rose-500 text-[11px] mt-1 font-medium">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">პაროლი:</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="••••••••"
              className={`w-full px-3 py-2 border rounded-lg text-xs outline-none transition ${
                errors.password
                  ? 'border-rose-400 bg-rose-50/40 focus:ring-2 focus:ring-rose-300'
                  : 'border-slate-200 focus:ring-2 focus:ring-purple-500'
              }`}
            />
            {errors.password && <p className="text-rose-500 text-[11px] mt-1 font-medium">{errors.password}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
          >
            სისტემაში შესვლა
          </button>
        </form>
      )}
    </div>
  );
}

