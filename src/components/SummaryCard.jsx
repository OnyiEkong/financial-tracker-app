const variants = {
  green: {
    card: 'bg-green-50 border-green-200',
    label: 'text-green-800',
    amount: 'text-green-700',
    icon: '↑',
    iconColor: 'bg-green-100 text-green-600',
  },
  red: {
    card: 'bg-red-50 border-red-200',
    label: 'text-red-800',
    amount: 'text-red-600',
    icon: '↓',
    iconColor: 'bg-red-100 text-red-500',
  },
  amber: {
    card: 'bg-amber-50 border-amber-200',
    label: 'text-amber-900',
    amount: 'text-amber-800',
    icon: '⊜',
    iconColor: 'bg-amber-100 text-amber-700',
  },
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
  }).format(Math.abs(amount));
}

export default function SummaryCard({ label, amount, colorVariant }) {
  const v = variants[colorVariant];
  const isNegative = amount < 0;

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 flex flex-col gap-3 ${v.card}`}>
      <div className="flex items-center justify-between">
        <span className={`text-xs font-semibold uppercase tracking-widest ${v.label} opacity-75`}>
          {label}
        </span>
        <span
          className={`text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${v.iconColor}`}
          aria-hidden="true"
        >
          {v.icon}
        </span>
      </div>
      <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${v.amount}`}>
        {isNegative && <span className="mr-0.5">-</span>}
        {formatCurrency(amount)}
      </span>
    </div>
  );
}
