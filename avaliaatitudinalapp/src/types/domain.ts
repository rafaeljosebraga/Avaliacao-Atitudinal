export type ActionResult<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export type StudentStatus = 'active' | 'inactive' | 'transferred';
export type StudentFollowUpStatus = 'stable' | 'in_progress' | 'attention' | 'critical';
export type ClassSegment = 'elementary_1' | 'elementary_2' | 'high_school';
export type AttitudinalAssessmentStatus = 'draft' | 'published' | 'finalized';

export interface Class {
  id: string;
  name: string;
  schoolYear: number;
  segment: ClassSegment;
  createdAt: string;
  updatedAt: string;
}

export interface Student {
  id: string;
  classId: string;
  name: string;
  registration: string;
  status: StudentStatus;
  followUpStatus: StudentFollowUpStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Teacher {
  id: string;
  name: string;
  institutionalEmail: string;
  discipline: string;
  createdAt: string;
  updatedAt: string;
}

export interface AttitudinalDimension {
  id: string;
  name: string;
  description: string;
  active: boolean;
  createdAt: string;
}

export interface AttitudinalAssessment {
  id: string;
  teacherId: string;
  studentId: string;
  dimensionId: string;
  periodId: string;
  score: number;
  evaluationDate: string;
  observation: string;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentPeriod {
  id: string;
  year: number;
  term: number;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface Observation {
  id: string;
  teacherId: string;
  studentId: string;
  type: string;
  description: string;
  context: string;
  pedagogicalJustification: string;
  registrationDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface FormativeReport {
  id: string;
  studentId: string;
  addressedPoint: string;
  feedbackText: string;
  resultingAverage: number;
  status: string;
  sendDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Coordinator {
  id: string;
  name: string;
  institutionalEmail: string;
  role: string;
  createdAt: string;
}

export interface Guardian {
  id: string;
  name: string;
  institutionalEmail: string;
  kinship: string;
  createdAt: string;
}

export interface SelfAssessment {
  id: string;
  title: string;
  description: string;
  responseDeadline: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface SelfAssessmentResponse {
  id: string;
  selfAssessmentId: string;
  studentId: string;
  scale: number;
  reflection: string;
  finalized: boolean;
  responseDate: string;
  createdAt: string;
}

export interface EarlyAlert {
  id: string;
  studentId: string;
  detectedSignal: string;
  indicatorsCount: number;
  level: string;
  detectionDate: string;
  createdAt: string;
}

export interface StrengtheningAction {
  id: string;
  title: string;
  targetAudience: string;
  responsible: string;
  status: string;
  startDate: string;
  reviewDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  id: string;
  category: string;
  lastUpdate: string;
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  content: string;
  read: boolean;
  sentAt: string;
  createdAt: string;
  updatedAt: string;
}
