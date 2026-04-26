import { useState } from 'react';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(amount);
}

export default function BudgetProgress({ transactions, budget, onSetBudget, month }) {
  const [editing, setEditing] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const spent = transactions
    .filter((t) => t.type === 'expense' && t.date.startsWith(month))
    .reduce((sum, t) => sum + t.amount, 0);

  const monthLabel = new Date(month + '-02').toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  function handleSubmit(e) {
    e.preventDefault();
    const val = parseFloat(inputValue);
    if (val > 0) {
      onSetBudget(month, val);
      setEditing(false);
      setInputValue('');
    }
  }

  function startEdit() {
    setInputValue(budget !== null ? String(budget) : '');
    setEditing(true);
  }

  function handleCancel() {
    setEditing(false);
    setInputValue('');
  }

  const percent = budget ? Math.min((spent / budget) * 100, 100) : 0;
  const overBudget = budget !== null && spent > budget;
  const nearLimit = budget !== null && !overBudget && percent >= 80;

  const barColor = overBudget
    ? 'bg-red-500'
    : nearLimit
    ? 'bg-amber-400'
    : 'bg-green-500';

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col gap-3">
      {overBudget && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-start gap-3"
        >
          <span className="text-red-500 text-base leading-none mt-0.5 shrink-0" aria-hidden="true">
            ⚠
          </span>
          <div>
            <p className="text-red-700 text-sm font-semibold">You&rsquo;ve gone over budget!</p>
            <p className="text-red-500 text-xs mt-0.5">
              Overspent by {formatCurrency(spent - budget)} in {monthLabel}.
            </p>
          </div>
        </div>
      )}

      {nearLimit && !overBudget && (
        <div
          role="status"
          className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-center gap-2"
        >
          <span className="text-amber-500 text-sm shrink-0" aria-hidden="true">⚡</span>
          <p className="text-amber-800 text-xs font-medium">
            Heads up — you&rsquo;ve used{' '}
            <span className="font-bold">{percent.toFixed(0)}%</span> of your budget for {monthLabel}.
          </p>
        </div>
      )}

      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-stone-800">Monthly Budget</p>
          <p className="text-xs text-stone-400 mt-0.5">{monthLabel}</p>
        </div>
        <button
          onClick={startEdit}
          className="text-xs font-medium px-3 py-1 rounded-full border border-stone-200 text-stone-600 hover:border-stone-400 hover:text-stone-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 shrink-0"
        >
          {budget === null ? 'Set budget' : 'Edit'}
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="number"
            min="0.01"
            step="0.01"
            autoFocus
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter monthly budget"
            className="flex-1 border border-stone-200 rounded-xl px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 bg-stone-50"
          />
          <button
            type="submit"
            className="text-white rounded-xl px-4 py-1.5 text-sm font-semibold hover:opacity-90 active:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-1"
            style={{ backgroundColor: '#8B6F47' }}
          >
            Save
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="text-stone-500 hover:text-stone-700 text-sm px-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 rounded-lg"
          >
            Cancel
          </button>
        </form>
      )}

      {budget === null ? (
        <p className="text-xs text-stone-400 italic">
          No budget set for this month. Set one to track your spending.
        </p>
      ) : (
        <div className="flex flex-col gap-1.5">
          <div
            className="h-3 bg-stone-100 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={Math.round(percent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Budget used: ${Math.round(percent)}%`}
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ${barColor}`}
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="flex justify-between items-baseline">
            <span className="text-xs text-stone-500">
              <span className="font-medium">{formatCurrency(spent)}</span>
              <span className="text-stone-400"> spent of {formatCurrency(budget)}</span>
            </span>
            <span className={`text-xs font-medium ${overBudget ? 'text-red-500' : 'text-stone-500'}`}>
              {overBudget
                ? `${formatCurrency(spent - budget)} over`
                : `${formatCurrency(budget - spent)} left`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
