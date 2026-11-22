"use client";

import { useEffect, useState } from "react";
import type { Student } from "@/types/domain";
import { listStudents } from "@/lib/data";
import { StudentCard } from "@/components/students/student-card";

// Listagem de estudantes
export default function StudentsPage(): React.JSX.Element {
  const [students, setStudents] = useState<Student[]>([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load(): Promise<void> {
      try {
        setIsLoading(true);
        setError(null);
        const data = await listStudents();
        if (!cancelled) {
          setStudents(data);
          setIsLoading(false);
        }
      } catch {
        if (!cancelled) {
          setError("Erro ao carregar estudantes. Tente novamente mais tarde.");
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(query.toLowerCase()) ||
      student.registration.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main className="mx-auto max-w-5xl p-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Estudantes — Avaliação Atitudinal
        </h1>
      </header>

      <div className="mb-6">
        <label htmlFor="search-students" className="sr-only">
          Buscar estudantes por nome ou matrícula
        </label>
        <input
          id="search-students"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por nome ou matrícula..."
          className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {isLoading && (
        <div
          role="status"
          className="rounded-lg border border-blue-200 bg-blue-50 p-6 text-center text-blue-700"
        >
          <p className="font-medium">Carregando estudantes...</p>
        </div>
      )}

      {!isLoading && error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-700"
        >
          <p className="font-medium">{error}</p>
        </div>
      )}

      {!isLoading && !error && students.length === 0 && (
        <div
          role="status"
          className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center text-gray-600"
        >
          <p className="text-base font-medium">Nenhum estudante cadastrado.</p>
          <p className="mt-1 text-sm text-gray-500">
            O sistema ainda não possui estudantes registrados no mock.
          </p>
        </div>
      )}

      {!isLoading && !error && students.length > 0 && filteredStudents.length === 0 && (
        <div
          role="status"
          className="rounded-lg border border-gray-200 bg-gray-50 p-8 text-center text-gray-600"
        >
          <p className="text-base font-medium">Nenhum estudante encontrado.</p>
          <p className="mt-1 text-sm text-gray-500">
            Nenhum resultado corresponde ao termo &quot;{query}&quot;.
          </p>
        </div>
      )}

      {!isLoading && !error && filteredStudents.length > 0 && (
        <section
          aria-label="Lista de estudantes"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredStudents.map((student) => (
            <StudentCard key={student.id} student={student} />
          ))}
        </section>
      )}
    </main>
  );
}
