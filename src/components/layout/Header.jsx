import { Plus, WalletCards } from 'lucide-react';

function Header({ onOpenModal }) {
  return (
    <header className="sticky top-0 z-40 pt-3">
      <div className="glass-panel overflow-hidden border-white/15 bg-slate-950/80 shadow-glow backdrop-blur-2xl">
        <div className="relative px-5 py-4 sm:px-6">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-500/20 via-white/[0.04] to-accent-500/14" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="hidden rounded-xl border border-white/10 bg-white/5 p-3 sm:block">
                <WalletCards className="h-5 w-5 text-brand-300" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-brand-300">
                  Expense Tracker
                </p>
                <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Manage transactions with a cleaner monthly workflow.
                </h1>
                <p className="max-w-2xl text-sm text-slate-300">
                  Add entries from the modal, review trends across recent months,
                  and keep your records organized in one responsive dashboard.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
              >
                <Plus className="mr-2 h-4 w-4" />
                Add transaction
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
