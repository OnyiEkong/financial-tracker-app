import { useState } from 'react';

const EXPENSE_CATEGORIES = ['Food', 'Rent', 'Transport', 'Entertainment', 'Health', 'Shopping', 'Utilities', 'Other'];
const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Other'];

const today = new Date().toISOString().split('T')[0];

const inputClass =
  'border border-stone-200 rounded-xl px-3 py-2 text-sm text-stone-800 bg-stone-50 ' +
  'focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent ' +
  'hover:border-stone-300 transition-colors placeholder:text-stone-400 w-full';

export default function TransactionForm({ onAdd }) {
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(today);
  const [error, setError] = useState('');

  const categories = type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  function handleTypeChange(newType) {
    setType(newType);
    setCategory(newType === 'expense' ? EXPENSE_CATEGORIES[0] : INCOME_CATEGORIES[0]);
    setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0) {
      setError('Please enter a valid amount greater than 0.');
      return;
    }
    if (!description.trim()) {
      setError('Please enter a description.');
      return;
    }
    setError('');
    onAdd({ type, amount: parsed, category, description: description.trim(), date });
    setAmount('');
    setDescription('');
    setDate(today);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      {/* Type toggle */}
      <div className="flex rounded-xl overflow-hidden border border-stone-200 p-0.5 gap-0.5 bg-stone-100">
        <button
          type="button"
          onClick={() => handleTypeChange('expense')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
            type === 'expense'
              ? 'bg-red-500 text-white shadow-sm'
              : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'
          }`}
        >
          Expense
        </button>
        <button
          type="button"
          onClick={() => handleTypeChange('income')}
          className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
            type === 'income'
              ? 'bg-green-500 text-white shadow-sm'
              : 'text-stone-500 hover:text-stone-700 hover:bg-stone-50'
          }`}
        >
          Income
        </button>
      </div>

      {/* Amount + Date */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
            Amount (₦)
          </label>
          <input
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      {/* Category */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputClass}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Description */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-stone-500 uppercase tracking-widest">
          Description
        </label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="e.g. Grocery shopping"
          className={inputClass}
          maxLength={120}
        />
      </div>

      {/* Error */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-1.5 text-red-600 text-xs bg-red-50 border border-red-200 rounded-lg px-3 py-2"
        >
          <span aria-hidden="true" className="shrink-0">⚠</span>
          <span>{error}</span>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="text-white rounded-xl py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 active:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 mt-1"
        style={{ backgroundColor: '#8B6F47' }}
      >
        Add {type === 'expense' ? 'Expense' : 'Income'}
      </button>
    </form>
  );
}
