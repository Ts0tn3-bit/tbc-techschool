import React, { useState } from 'react';

/**
 * TodoList კომპონენტი - მასივის (Array) მართვა State-ში.
 * განხილული საკითხები:
 * 1. მასივში ელემენტის დამატება (...prev, newItem).
 * 2. მასივიდან ელემენტის წაშლა (filter მეთოდი).
 * 3. მასივში ელემენტის განახლება (map მეთოდი).
 */
export default function TodoList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'useState ჰუკის გაცნობა', completed: true },
    { id: 2, text: 'დავალების პრაქტიკული შესრულება', completed: false },
  ]);
  const [inputText, setInputText] = useState('');
  // დამატება
  const addTask = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    alert(Date.now())
    const newTask = {
      id: Date.now(),
      text: inputText.trim(),
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setInputText('');
  };

  // სტატუსის განახლება (Toggle completed)
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // წაშლა
  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-slate-100">
      <h3 className="text-xl font-bold text-slate-800 mb-2">4. Array State (მასივის მართვა)</h3>
      <p className="text-sm text-slate-500 mb-4">
        ელემენტების დამატება (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">[...prev, item]</code>),
        შეცვლა (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">map</code>) და
        წაშლა (<code className="text-pink-600 bg-pink-50 px-1 py-0.5 rounded">filter</code>).
      </p>

      {/* ახალი დავალების შეყვანის ფორმა */}
      <form onSubmit={addTask} className="flex gap-2 mb-4">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="ახალი დავალება..."
          className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition"
        >
          დამატება
        </button>
      </form>

      {/* დავალებების სია */}
      <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
        {tasks.length === 0 ? (
          <p className="text-xs text-slate-400 text-center py-4">დავალებები არ არის.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center justify-between p-2.5 rounded-lg border text-sm transition ${task.completed
                ? 'bg-slate-50 border-slate-200 text-slate-400 line-through'
                : 'bg-white border-slate-200 text-slate-700 hover:border-blue-200'
                }`}
            >
              <div
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-2 cursor-pointer select-none flex-1"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="rounded text-blue-600 focus:ring-0 cursor-pointer"
                />
                <span className="text-xs">{task.text}</span>
              </div>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-rose-500 hover:text-rose-700 text-xs px-2 py-1 font-semibold"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

