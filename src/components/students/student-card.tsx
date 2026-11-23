"use client";

// Importa o tipo do domínio
import type { Student } from "../../types/domain";

// Props do StudentCard
export type StudentCardProps = {
  student: Student;
  onSelect?: (id: string) => void;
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
  onSelect,
  attitudeAverage,
  lastAssessmentDate,
}: StudentCardProps): React.JSX.Element {
  const statusLabel = STATUS_LABELS[student.status] ?? student.status;
  const followUpLabel = FOLLOW_UP_LABELS[student.followUpStatus] ?? student.followUpStatus;

  return (
    <article
      aria-label={`Estudante ${student.name}`}
      className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{student.name}</h2>
          <p className="text-xs text-gray-500">ID: {student.id}</p>
        </div>
        {onSelect && (
          <button
            type="button"
            onClick={() => onSelect(student.id)}
            aria-label={`Ver detalhes de ${student.name}`}
            className="rounded bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Detalhes
          </button>
        )}
      </header>

      {/* Lista com os dados do estudante */}
      <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-xs font-medium text-gray-500">Matrícula</dt>
          <dd className="font-mono text-gray-900">{student.registration}</dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-gray-500">Status</dt>
          <dd className="text-gray-900">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                student.status === "active"
                  ? "bg-green-100 text-green-800"
                  : student.status === "inactive"
                  ? "bg-gray-100 text-gray-800"
                  : "bg-amber-100 text-amber-800"
              }`}
              aria-label={`Status: ${statusLabel}`}
            >
              {statusLabel}
            </span>
          </dd>
        </div>

        <div>
          <dt className="text-xs font-medium text-gray-500">Acompanhamento</dt>
          <dd className="text-gray-900">
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                student.followUpStatus === "stable"
                  ? "bg-emerald-100 text-emerald-800"
                  : student.followUpStatus === "in_evolution"
                  ? "bg-blue-100 text-blue-800"
                  : student.followUpStatus === "attention"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
              aria-label={`Acompanhamento: ${followUpLabel}`}
            >
              {followUpLabel}
            </span>
          </dd>
        </div>

        {attitudeAverage !== undefined && (
          <div>
            <dt className="text-xs font-medium text-gray-500">Média Atitudinal</dt>
            <dd className="font-semibold text-gray-900">{attitudeAverage.toFixed(1)}</dd>
          </div>
        )}
      </dl>

      {lastAssessmentDate && (
        <footer className="mt-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
          <span>Última avaliação: {lastAssessmentDate}</span>
        </footer>
      )}
    </article>
  );
}
