"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-lg border border-danger/30 bg-surface p-6" role="alert">
        <h1 className="text-lg font-semibold text-foreground">Não foi possível carregar os estudantes</h1>
        <p className="mt-2 text-sm text-muted">Verifique a conexão com o Supabase e tente novamente.</p>
        <button type="button" onClick={reset} className="mt-4 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Tentar novamente</button>
      </div>
    </main>
  );
}
