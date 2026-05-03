import { useState } from "react";

export function EventsCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-8 border rounded-2xl shadow-lg bg-white max-w-sm mx-auto mt-20 text-center">
      <h2 className="text-blue-500 font-bold text-xs uppercase tracking-widest mb-1">GMC Events</h2>
      <p className="text-2xl font-bold text-gray-800 mb-6">Scheduled this week: {count}</p>
      <div className="flex gap-2 justify-center">
        <button className="rounded-md bg-blue-500 px-4 py-2 text-white font-medium" onClick={() => setCount(count + 1)}>+ Add</button>
        <button className="rounded-md bg-gray-100 px-4 py-2 text-gray-700 font-medium" onClick={() => setCount(count > 0 ? count - 1 : 0)}>– Remove</button>
        <button className="rounded-md bg-gray-100 px-4 py-2 text-gray-700 font-medium" onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
}