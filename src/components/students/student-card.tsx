import Link from "next/link";
import type { Student } from "@/types/domain";

// Props do StudentCard
export type StudentCardProps = {
  student: Student;
  attitudeAverage?: number;
  lastAssessmentDate?: string;
};

// Rótulos legíveis para os status do estudante
const STATUS_LABELS: Record<Student["status"], string> = {
  active: "Ativo",
  inactive: "Inativo",
  transferred: "Transferido",
};

// Rótulos legíveis para o status de acompanhamento pedagógico
const FOLLOW_UP_LABELS: Record<Student["followUpStatus"], string> = {
  stable: "Estável",
  in_evolution: "Em evolução",
  attention: "Atenção",
  critical: "Crítico",
};

// Card de estudante reutilizável
// Exibe nome, matrícula e status legível
export function StudentCard({
  student,
  attitudeAverage,
  lastAssessmentDate,
}: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABELS[student.status] ?? student.status;
  const followUpLabel = FOLLOW_UP_LABELS[student.followUpStatus] ?? student.followUpStatus;

  return (
    <article
      aria-label={`Estudante ${student.name}`}
      className="rounded-lg border border-border bg-surface p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">{student.name}</h2>
          <p className="text-xs text-muted">ID: {student.id}</p>
        </div>
        <Link href={`/students/${student.id}`} aria-label={`Ver detalhes de ${student.name}`} className="rounded bg-surface-muted px-2.5 py-1 text-xs font-medium text-accent hover:bg-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Detalhes</Link>
      </header>

      {/* Lista com os dados do estudante */}
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs font-medium text-muted">Matrícula</dt>
          <dd className="font-mono text-foreground">{student.registration}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-muted">Status</dt>
          <dd className="text-foreground">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                student.status === "active"
                  ? "bg-badge-success-bg text-badge-success-fg"
                  : student.status === "inactive"
                  ? "bg-badge-neutral-bg text-badge-neutral-fg"
                  : "bg-badge-warning-bg text-badge-warning-fg"
              }`}
              aria-label={`Status: ${statusLabel}`}
            >
              {statusLabel}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-muted">Acompanhamento</dt>
          <dd className="text-foreground">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                student.followUpStatus === "stable"
                  ? "bg-badge-success-bg text-badge-success-fg"
                  : student.followUpStatus === "in_evolution"
                  ? "bg-badge-info-bg text-badge-info-fg"
                  : student.followUpStatus === "attention"
                  ? "bg-badge-warning-bg text-badge-warning-fg"
                  : "bg-badge-danger-bg text-badge-danger-fg"
              }`}
              aria-label={`Acompanhamento: ${followUpLabel}`}
            >
              {followUpLabel}
            </span>
          </dd>
        </div>

        {attitudeAverage !== undefined && (
          <div>
            <dt className="text-xs font-medium text-muted">Média Atitudinal</dt>
            <dd className="font-semibold text-foreground">{attitudeAverage.toFixed(1)}</dd>
          </div>
        )}
      </dl>

      {lastAssessmentDate && (
        <footer className="mt-4 border-t border-border pt-3 text-xs text-muted">
          <span>Última avaliação: {lastAssessmentDate}</span>
        </footer>
      )}
    </article>
  );
}
