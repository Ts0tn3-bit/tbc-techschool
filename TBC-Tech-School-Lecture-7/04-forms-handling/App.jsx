import React from 'react';
import ControlledInput from './components/ControlledInput.jsx';
import MultiFieldForm from './components/MultiFieldForm.jsx';
import FormValidationSubmit from './components/FormValidationSubmit.jsx';
import CheckboxesAndSelect from './components/CheckboxesAndSelect.jsx';

/**
 * თემა 4: ფორმებთან მუშაობა React-ში (Forms & Controlled Components)
 * გასაშვები მთავარი კომპონენტი (App.jsx)
 */
export default function App() {
  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="mb-10 text-center">
          <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 text-xs font-semibold rounded-full mb-3 uppercase tracking-wider">
            TBC Tech School • Lecture 3
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            თემა 4: ფორმებთან მუშაობა React-ში
          </h1>
          <p className="mt-2 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            მართვადი კომპონენტები (<code className="bg-slate-200 px-1 py-0.5 rounded text-purple-700 font-mono">Controlled Components</code>),
            მრავალი ველის მართვა ერთიანი State-ით, ფორმის ვალიდაცია და გაგზავნა (<code className="bg-slate-200 px-1 py-0.5 rounded text-purple-700 font-mono">onSubmit</code>).
          </p>
        </header>

        {/* კომპონენტების გრიდი */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ControlledInput />
          <MultiFieldForm />
          <FormValidationSubmit />
          <CheckboxesAndSelect />
        </div>

        {/* ლექტორის რჩევები */}
        <footer className="mt-12 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <h4 className="font-bold text-slate-800 text-base mb-3 flex items-center gap-2">
            <span className="text-purple-600">📝</span> ლექტორის შეჯამება React ფორმებზე:
          </h4>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside">
            <li>
              <strong className="text-slate-800">Single Source of Truth:</strong> Controlled კომპონენტში მონაცემის ერთადერთი ჭეშმარიტი წყარო არის React-ის State, რომელსაც ინფუთის <code className="font-mono bg-slate-100 px-1">value</code> იღებს.
            </li>
            <li>
              <strong className="text-slate-800">e.preventDefault():</strong> ფორმის გაგზავნისას აუცილებლად გამოიძახეთ <code className="font-mono bg-slate-100 px-1">e.preventDefault()</code>, რათა ბრაუზერმა არ გადატვირთოს მთელი გვერდი.
            </li>
            <li>
              <strong className="text-slate-800">მასშტაბური ფორმები:</strong> მრავალი ველის დროს შექმენით ერთიანი ობიექტი და გამოიყენეთ <code className="font-mono bg-slate-100 px-1">[e.target.name]: e.target.value</code>.
            </li>
            <li>
              <strong className="text-slate-800">Checkbox vs Input:</strong> ჩექბოქსებისთვის მნიშვნელობა იკითხება <code className="font-mono bg-slate-100 px-1">e.target.checked</code> თვისებიდან და არა <code className="font-mono bg-slate-100 px-1">e.target.value</code>-დან!
            </li>
          </ul>
        </footer>
      </div>
    </div>
  );
}

