export function StateBanner({ type, title, message, onRetry }) {
  const styles = {
    loading: 'border-sky-500/40 bg-sky-950/40 text-sky-200',
    error: 'border-rose-500/40 bg-rose-950/40 text-rose-200',
    empty: 'border-slate-700 bg-slate-900/60 text-slate-300',
  };

  return (
    <div className={`rounded-xl border p-5 text-center ${styles[type] ?? styles.empty}`}>
      {type === 'loading' && (
        <div className="mx-auto mb-3 h-6 w-6 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
      )}
      <p className="font-semibold">{title}</p>
      {message && <p className="mt-1 text-sm opacity-80">{message}</p>}
      {type === 'error' && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500"
        >
          Thử lại
        </button>
      )}
    </div>
  );
}