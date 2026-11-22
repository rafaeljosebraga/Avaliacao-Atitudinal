export type ActionResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        fields?: Record<string, string[]>;
      };
    };

export type StudentStatus = 'active' | 'inactive' | 'transferred';
export type StudentFollowUpStatus = 'stable' | 'in_progress' | 'attention' | 'critical';
export type ClassSegment = 'elementary_1' | 'elementary_2' | 'high_school';
export type AttitudinalAssessmentStatus = 'draft' | 'published' | 'finalized';
export type EarlyAlertLevel = 'low' | 'attention' | 'critical';
export type FormativeReportStatus = 'draft' | 'sent' | 'reviewed';
export type SelfAssessmentStatus = 'draft' | 'active' | 'closed';
export type ObservationType = 'positive' | 'attention' | 'neutral';

export type Class = {
  id: string;
  name: string;
  schoolYear: number;
  segment: ClassSegment;
  createdAt: string;
  updatedAt: string;
};

export type Student = {
  id: string;
  classId: string;
  name: string;
  registration: string;
  status: StudentStatus;
  followUpStatus: StudentFollowUpStatus;
  createdAt: string;
  updatedAt: string;
};

export type Teacher = {
  id: string;
  name: string;
  institutionalEmail: string;
  discipline: string;
  createdAt: string;
  updatedAt: string;
};

export type AttitudinalDimension = {
  id: string;
  name: string;
  description: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

export type AttitudinalAssessment = {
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
};

export type AssessmentPeriod = {
  id: string;
  year: number;
  term: number;
  startDate: string;
  endDate: string;
  createdAt: string;
  updatedAt: string;
};

export type Observation = {
  id: string;
  teacherId: string;
  studentId: string;
  dimensionId: string;
  periodId: string;
  type: ObservationType;
  description: string;
  context: string;
  pedagogicalJustification: string;
  registrationDate: string;
  createdAt: string;
  updatedAt: string;
};

export type FormativeReport = {
  id: string;
  studentId: string;
  teacherId: string;
  periodId: string;
  dimensionId: string;
  addressedPoint: string;
  feedbackText: string;
  resultingAverage: number;
  status: FormativeReportStatus;
  sendDate: string;
  createdAt: string;
  updatedAt: string;
};

export type Coordinator = {
  id: string;
  name: string;
  institutionalEmail: string;
  role: string;
  createdAt: string;
  updatedAt: string;
};

export type Guardian = {
  id: string;
  name: string;
  institutionalEmail: string;
  kinship: string;
  createdAt: string;
  updatedAt: string;
};

export type SelfAssessment = {
  id: string;
  title: string;
  description: string;
  responseDeadline: string;
  status: SelfAssessmentStatus;
  createdAt: string;
  updatedAt: string;
};

export type SelfAssessmentResponse = {
  id: string;
  selfAssessmentId: string;
  studentId: string;
  dimensionId: string;
  scale: number;
  reflection: string;
  finalized: boolean;
  responseDate: string;
  createdAt: string;
};

export type EarlyAlert = {
  id: string;
  studentId: string;
  detectedSignal: string;
  indicatorsCount: number;
  level: EarlyAlertLevel;
  detectionDate: string;
  createdAt: string;
};

export type Conversation = {
  id: string;
  category: string;
  lastUpdate: string;
  createdAt: string;
};

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  content: string;
  read: boolean;
  sentAt: string;
  createdAt: string;
};

export type PedagogicalIntervention = {
  id: string;
  studentId: string;
  coordinatorId: string;
  title: string;
  actionDate: string;
  contextAndReason: string;
  createdAt: string;
  updatedAt: string;
};
