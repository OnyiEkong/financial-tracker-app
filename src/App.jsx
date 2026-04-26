import { useTransactions } from './hooks/useTransactions';
import { useBudget } from './hooks/useBudget';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import CategoryChart from './components/CategoryChart';

const currentMonth = new Date().toISOString().slice(0, 7);

export default function App() {
  const { transactions, addTransaction, deleteTransaction } = useTransactions();
  const { getBudgetForMonth, setBudgetForMonth } = useBudget();

  const budget = getBudgetForMonth(currentMonth);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#fdf8f0' }}>
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6 sm:gap-8">
        <Dashboard
          transactions={transactions}
          budget={budget}
          onSetBudget={setBudgetForMonth}
          currentMonth={currentMonth}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          <section className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5 sm:p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 pb-1 border-b border-stone-100">
              <span aria-hidden="true" className="text-base leading-none" style={{ color: '#8B6F47' }}>＋</span>
              <h2 className="text-sm font-semibold text-stone-700 tracking-wide uppercase">
                Add Transaction
              </h2>
            </div>
            <TransactionForm onAdd={addTransaction} />
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2 pb-1 border-b border-stone-100">
              <span aria-hidden="true" className="text-base leading-none" style={{ color: '#8B6F47' }}>◑</span>
              <h2 className="text-sm font-semibold text-stone-700 tracking-wide uppercase">
                Spending by Category
              </h2>
            </div>
            <CategoryChart transactions={transactions} />
          </section>
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-stone-200 p-5 sm:p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2 pb-1 border-b border-stone-100">
            <span aria-hidden="true" className="text-base leading-none" style={{ color: '#8B6F47' }}>≡</span>
            <h2 className="text-sm font-semibold text-stone-700 tracking-wide uppercase">
              Transactions
            </h2>
          </div>
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </section>
      </main>

      <footer className="border-t border-stone-200 py-4 mt-4">
        <p className="text-center text-xs text-stone-400">
          Data saved locally in your browser &mdash; no account required.
        </p>
      </footer>
    </div>
  );
}
