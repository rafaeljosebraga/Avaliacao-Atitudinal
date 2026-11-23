// Funções de leitura da camada mock.

import type { Student } from "../../types/domain";
import { MOCK_STUDENTS } from "./students";

// Simula um atraso de rede
function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Lista todos os estudantes
export async function listStudents(): Promise<Student[]> {
  await delay(600); // latência
  return [...MOCK_STUDENTS];
}

// Busca um estudante por id (null se não encontrado)
export async function getStudent(id: string): Promise<Student | null> {
  await delay(500); // latência
  const student = MOCK_STUDENTS.find((item) => item.id === id);
  return student ? { ...student } : null;
}
