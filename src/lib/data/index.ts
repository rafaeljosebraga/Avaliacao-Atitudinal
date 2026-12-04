import type { Student, StudentFollowUpStatus, StudentStatus } from "@/types/domain";
import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

function toStudent(row: StudentRow): Student {
  return {
    id: row.id,
    classId: row.class_id,
    name: row.name,
    registration: row.registration,
    status: row.status as StudentStatus,
    followUpStatus: row.follow_up_status as StudentFollowUpStatus,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select("*").order("name");
  if (error) throw new Error(`Não foi possível listar estudantes: ${error.message}`);
  return data.map(toStudent);
}

export async function getStudent(id: string): Promise<Student | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select("*").eq("id", id).maybeSingle();
  if (error) throw new Error(`Não foi possível carregar o estudante: ${error.message}`);
  return data ? toStudent(data) : null;
}
