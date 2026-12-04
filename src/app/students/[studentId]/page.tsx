import { notFound } from "next/navigation";
import { getStudent } from "@/lib/data";

const statusLabels = { active: "Ativo", inactive: "Inativo", transferred: "Transferido" } as const;
const followUpLabels = { stable: "Estável", in_evolution: "Em evolução", attention: "Atenção", critical: "Crítico" } as const;

export default async function StudentDetailPage({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  return (
    <article className="mt-8 rounded-lg border border-border bg-surface p-6 shadow-sm sm:p-8">
      <header className="border-b border-border pb-6">
        <p className="text-sm font-semibold text-accent">Detalhes do estudante</p>
        <h1 className="mt-1 text-3xl font-bold text-foreground">{student.name}</h1>
      </header>
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        <div><dt className="text-sm text-muted">Matrícula</dt><dd className="mt-1 font-mono text-foreground">{student.registration}</dd></div>
        <div><dt className="text-sm text-muted">Status</dt><dd className="mt-1 text-foreground">{statusLabels[student.status]}</dd></div>
        <div><dt className="text-sm text-muted">Acompanhamento</dt><dd className="mt-1 text-foreground">{followUpLabels[student.followUpStatus]}</dd></div>
        <div><dt className="text-sm text-muted">Turma</dt><dd className="mt-1 font-mono text-foreground">{student.classId}</dd></div>
        <div><dt className="text-sm text-muted">Criado em</dt><dd className="mt-1 text-foreground">{new Date(student.createdAt).toLocaleDateString("pt-BR")}</dd></div>
        <div><dt className="text-sm text-muted">Atualizado em</dt><dd className="mt-1 text-foreground">{new Date(student.updatedAt).toLocaleDateString("pt-BR")}</dd></div>
      </dl>
    </article>
  );
}
