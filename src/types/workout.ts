// 운동 도메인 타입

export type SplitDay =
  | "chest_tri"
  | "back_bi"
  | "shoulder_tri"
  | "leg_a"
  | "leg_b";

export const SPLIT_LABEL: Record<SplitDay, string> = {
  chest_tri: "가슴+삼두",
  back_bi: "등+이두",
  shoulder_tri: "어깨+삼두",
  leg_a: "하체 A",
  leg_b: "하체 B",
};

export const SPLIT_ORDER: SplitDay[] = [
  "chest_tri",
  "back_bi",
  "shoulder_tri",
  "leg_a",
  "leg_b",
];

export type ExerciseCategory =
  | "machine"
  | "barbell"
  | "dumbbell"
  | "cable"
  | "bodyweight";

export interface Exercise {
  id: string;
  name: string; // 한글 표시명
  alias?: string; // 영문/별칭
  category: ExerciseCategory;
  splits: SplitDay[]; // 어느 분할에 들어가는지
  notes?: string; // 폼 메모
  injuryFlag?: string; // ex. "좌측 팔꿈치 부하 주의"
}

export interface RoutineExercise {
  exerciseId: string;
  targetSets: number;
  targetReps: number;
  targetWeight?: number; // kg
  // 메인/보조 구분 — UI에 큰 글씨로 띄움
  isMain?: boolean;
  // 진행 목표 (다음 세션 추천용)
  progressionGoal?: string; // "73kg×12 안정화", "다음 세션 5kg 증량" 등
}

export interface Routine {
  id: string;
  splitDay: SplitDay;
  name: string;
  exercises: RoutineExercise[];
  updatedAt: number;
}

export interface SetLog {
  reps: number;
  weight: number; // kg
  rpe?: number; // 6-10
  isDrop?: boolean;
  isPR?: boolean;
  note?: string;
}

export interface ExerciseLog {
  exerciseId: string;
  sets: SetLog[];
  note?: string;
}

export interface Session {
  id: string;
  splitDay: SplitDay;
  routineId?: string;
  startedAt: number;
  endedAt?: number;
  exercises: ExerciseLog[];
  bodyweight?: number;
  note?: string;
}

// 메인 리프트 PR 추적 — 차트용
export interface PRRecord {
  exerciseId: string;
  weight: number;
  reps: number;
  date: number;
  sessionId: string;
}
