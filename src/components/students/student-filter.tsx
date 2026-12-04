"use client";

import { useMemo, useState } from "react";
import type { Student } from "@/types/domain";
import { StudentCard } from "./student-card";
import { TextField } from "@/components/ui/text-field";

export function StudentFilter({ students }: { students: Student[] }) {
  const [query, setQuery] = useState("");
  const filteredStudents = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return students;
    return students.filter((student) => student.name.toLowerCase().includes(normalizedQuery) || student.registration.toLowerCase().includes(normalizedQuery));
  }, [query, students]);

  return (
    <>
      <div className="mb-6 max-w-xl">
        <TextField label="Buscar estudantes" placeholder="Nome ou matrícula..." value={query} onChange={(event) => setQuery(event.target.value)} />
      </div>
      {filteredStudents.length === 0 ? (
        <div className="rounded-lg border border-border bg-surface p-8 text-center" role="status">
          <p className="font-medium">Nenhum estudante encontrado.</p>
          <p className="mt-1 text-sm text-muted">Tente outro nome ou matrícula.</p>
        </div>
      ) : (
        <section aria-label="Lista de estudantes" className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudents.map((student) => <StudentCard key={student.id} student={student} />)}
        </section>
      )}
    </>
  );
}
