import { ThemeToggle } from "@/components/theme/theme-toggle";

export default function StudentsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Avaliação Atitudinal</p>
            <p className="text-sm text-muted">Acompanhamento de estudantes</p>
          </div>
          <ThemeToggle />
        </div>
      </header>
      {children}
    </div>
  );
}
