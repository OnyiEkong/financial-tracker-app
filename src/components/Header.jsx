export default function Header() {
  return (
    <header className="shadow-md" style={{ backgroundColor: '#8B6F47' }}>
      <div className="max-w-5xl mx-auto px-4 py-5 flex items-center gap-3">
        {/* Wallet icon */}
        <span
          className="flex items-center justify-center rounded-lg p-2 shrink-0"
          style={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          aria-hidden="true"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-white"
          >
            <rect x="2" y="5" width="20" height="14" rx="2" />
            <path d="M16 13a1 1 0 1 0 2 0 1 1 0 0 0-2 0" />
            <path d="M2 10h20" />
          </svg>
        </span>

        <div>
          <h1 className="text-xl font-bold tracking-tight text-white leading-tight">
            Budget Tracker
          </h1>
          <p className="text-xs mt-0.5 leading-none" style={{ color: '#e8d5b7' }}>
            Track your income and expenses with ease
          </p>
        </div>
      </div>
    </header>
  );
}
