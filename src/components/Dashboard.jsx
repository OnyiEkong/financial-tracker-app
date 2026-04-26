import SummaryCard from './SummaryCard';
import BudgetProgress from './BudgetProgress';
import { getTotalIncome, getTotalExpenses, getBalance } from '../utils/calculations';

export default function Dashboard({ transactions, budget, onSetBudget, currentMonth }) {
  const income = getTotalIncome(transactions);
  const expenses = getTotalExpenses(transactions);
  const balance = getBalance(transactions);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <SummaryCard label="Total Income" amount={income} colorVariant="green" />
        <SummaryCard label="Total Expenses" amount={expenses} colorVariant="red" />
        <SummaryCard label="Net Balance" amount={balance} colorVariant="amber" />
      </div>
      <BudgetProgress
        transactions={transactions}
        budget={budget}
        onSetBudget={onSetBudget}
        month={currentMonth}
      />
    </div>
  );
}
