import React from 'react';

interface Props {
  categories: { name: string; count: number }[];
  active?: string | null;
  onSelect: (name: string | null) => void;
}

const CategorySidebar: React.FC<Props> = ({ categories, active, onSelect }) => {
  const total = categories.reduce((s, c) => s + c.count, 0);

  return (
    <aside className="w-64 shrink-0">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Categories</p>
        <ul className="space-y-1">
          <li
            onClick={() => onSelect(null)}
            className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all text-sm font-semibold ${
              active === null ? 'bg-teal-500 text-white' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <span>All</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${active === null ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{total}</span>
          </li>
          {categories.map(c => (
            <li
              key={c.name}
              onClick={() => onSelect(c.name)}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl cursor-pointer transition-all text-sm font-semibold ${
                active === c.name ? 'bg-teal-500 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span>{c.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${active === c.name ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>{c.count}</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default CategorySidebar;