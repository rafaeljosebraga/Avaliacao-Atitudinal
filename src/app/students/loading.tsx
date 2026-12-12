export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6" role="status">
      <div className="h-8 w-64 animate-pulse rounded bg-surface-muted" />
      <div className="mt-6 h-10 animate-pulse rounded bg-surface-muted" />
      <p className="mt-6 text-sm text-muted">Carregando estudantes...</p>
    </main>
  );
}
