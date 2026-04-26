import { useState } from 'react';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
}

function formatDate(dateStr) {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

const FILTER_OPTIONS = ['all', 'income', 'expense'];

const CATEGORY_ICONS = {
  Food: '🍽',
  Rent: '🏠',
  Transport: '🚌',
  Entertainment: '🎬',
  Health: '❤',
  Shopping: '🛍',
  Utilities: '💡',
  Salary: '💼',
  Freelance: '💻',
  Other: '•',
};

export default function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all');

  const filtered = transactions
    .filter((t) => filter === 'all' || t.type === filter)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="flex flex-col gap-4">
      {/* Filter pills */}
      <div className="flex gap-2" role="group" aria-label="Filter transactions">
        {FILTER_OPTIONS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-1 ${
              filter === f
                ? 'text-white shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200 hover:text-stone-800'
            }`}
            style={filter === f ? { backgroundColor: '#8B6F47' } : {}}
          >
            {f === 'all' ? 'All' : f === 'income' ? 'Income' : 'Expenses'}
          </button>
        ))}
        {transactions.length > 0 && (
          <span className="ml-auto text-xs text-stone-400 self-center">
            {filtered.length} {filtered.length === 1 ? 'entry' : 'entries'}
          </span>
        )}
      </div>

      {/* Empty states */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
          <span className="text-4xl opacity-30" aria-hidden="true">
            {transactions.length === 0 ? '💳' : '🔍'}
          </span>
          <p className="text-stone-400 text-sm">
            {transactions.length === 0
              ? 'No transactions yet. Add your first one above!'
              : 'No transactions match this filter.'}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-1.5" aria-label="Transaction list">
          {filtered.map((t) => (
            <li
              key={t.id}
              className="group flex items-center justify-between rounded-xl px-4 py-3 border border-stone-100 hover:border-stone-200 hover:bg-amber-50 transition-all"
              style={{ backgroundColor: 'rgba(254, 248, 240, 0.5)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                {/* Category icon badge */}
                <span
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm shrink-0 ${
                    t.type === 'income' ? 'bg-green-100' : 'bg-red-50'
                  }`}
                  aria-hidden="true"
                >
                  {CATEGORY_ICONS[t.category] ?? '•'}
                </span>

                <div className="min-w-0">
                  <p className="text-sm font-medium text-stone-800 truncate">{t.description}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span
                      className={`text-xs font-semibold px-1.5 py-px rounded-full ${
                        t.type === 'income'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-600'
                      }`}
                    >
                      {t.category}
                    </span>
                    <span className="text-xs text-stone-400">{formatDate(t.date)}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-3">
                <span
                  className={`text-sm font-bold tabular-nums ${
                    t.type === 'income' ? 'text-green-600' : 'text-red-500'
                  }`}
                >
                  {t.type === 'income' ? '+' : '-'}
                  {formatCurrency(t.amount)}
                </span>
                <button
                  onClick={() => onDelete(t.id)}
                  aria-label={`Delete transaction: ${t.description}`}
                  title="Delete"
                  className="w-7 h-7 flex items-center justify-center rounded-full text-stone-300 hover:text-red-400 hover:bg-red-50 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 opacity-0 group-hover:opacity-100"
                >
                  <span aria-hidden="true" className="text-base leading-none">&times;</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
