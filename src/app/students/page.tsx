import { listStudents } from "@/lib/data";
import { StudentFilter } from "@/components/students/student-filter";

export default async function StudentsPage() {
  const students = await listStudents();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8">
        <p className="text-sm font-semibold text-accent">Visão geral</p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight text-foreground">Estudantes</h1>
        <p className="mt-2 max-w-2xl text-muted">Consulte matrícula, status e acompanhamento atitudinal dos estudantes.</p>
      </header>
      {students.length === 0 ? <p className="rounded-lg border border-border bg-surface p-8 text-center">Nenhum estudante cadastrado.</p> : <StudentFilter students={students} />}
    </main>
  );
}
