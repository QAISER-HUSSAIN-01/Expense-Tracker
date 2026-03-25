import { Plus, WalletCards } from 'lucide-react';

function Header({ onOpenModal }) {
  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className="glass-panel overflow-hidden border-white/15 bg-slate-950/80 shadow-glow backdrop-blur-2xl">
        <div className="relative px-5 py-4 sm:px-6">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 via-white/[0.04] to-accent-500/14" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <div className="hidden rounded-xl border border-white/10 bg-white/5 p-3 sm:block">
                <WalletCards className="h-5 w-5 text-brand-300" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand-300">
                  Expense Tracker
                </p>
                <h1 className="mt-1 hidden text-2xl font-extrabold tracking-tight text-white sm:block sm:text-3xl">
                  Manage transactions with a cleaner monthly workflow.
                </h1>
                <p className="hidden max-w-2xl text-sm text-slate-300 sm:block">
                  Add entries from the modal, review trends across recent months,
                  and keep your records organized in one responsive dashboard.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-glow transition hover:-translate-y-0.5 sm:h-auto sm:w-auto sm:px-5 sm:py-3 sm:text-sm sm:font-semibold"
              aria-label="Add transaction"
            >
              <Plus className="h-5 w-5 sm:mr-2 sm:h-4 sm:w-4" />
              <span className="hidden sm:inline">Add transaction</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
