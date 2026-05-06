// 준현 시드 데이터 — 메모리 기반
// 다음 세션부터 이 데이터로 시작, 로그 쌓이면 자동 업데이트

import type { Exercise, Routine, PRRecord, SplitDay } from "@/types/workout";

export const SEED_EXERCISES: Exercise[] = [
  // 가슴
  {
    id: "chest_press_machine",
    name: "체스트프레스",
    alias: "Chest Press",
    category: "machine",
    splits: ["chest_tri"],
  },
  {
    id: "incline_press_machine",
    name: "인클라인 프레스",
    alias: "Incline Press",
    category: "machine",
    splits: ["chest_tri"],
  },
  {
    id: "pec_deck",
    name: "펙덱",
    alias: "Pec Deck",
    category: "machine",
    splits: ["chest_tri"],
  },
  // 삼두
  {
    id: "pushdown",
    name: "푸쉬다운",
    alias: "Pushdown",
    category: "cable",
    splits: ["chest_tri", "shoulder_tri"],
  },
  // 등
  {
    id: "lat_pulldown",
    name: "랫풀다운",
    alias: "Lat Pulldown",
    category: "cable",
    splits: ["back_bi"],
  },
  {
    id: "row_machine",
    name: "로우 머신",
    alias: "Row",
    category: "machine",
    splits: ["back_bi"],
  },
  {
    id: "supported_row",
    name: "서포티드 로우",
    alias: "Supported Row",
    category: "machine",
    splits: ["back_bi"],
  },
  // 이두
  {
    id: "ez_curl",
    name: "EZ바 컬",
    alias: "EZ Curl",
    category: "barbell",
    splits: ["back_bi"],
    injuryFlag: "좌측 팔꿈치 부하 주의",
  },
  {
    id: "cable_curl",
    name: "케이블 컬",
    alias: "Cable Curl",
    category: "cable",
    splits: ["back_bi"],
  },
  {
    id: "hammer_curl",
    name: "해머 컬",
    alias: "Hammer Curl",
    category: "dumbbell",
    splits: ["back_bi"],
  },
  // 어깨
  {
    id: "shoulder_press",
    name: "숄더 프레스",
    alias: "Shoulder Press",
    category: "machine",
    splits: ["shoulder_tri"],
    notes:
      "팔 앞으로 → 쇄골 천장 향해 들어올리기 → 팔꿈치 접고 바깥 회전 → 자극 유지하며 프레스. 날개뼈 억지로 내리면 삼두만 자극됨.",
  },
  {
    id: "lateral_raise",
    name: "사이드 레터럴 레이즈",
    alias: "Lateral Raise",
    category: "machine",
    splits: ["shoulder_tri"],
    notes: "의자 높이 3 고정",
  },
  {
    id: "rear_delt",
    name: "리어 델트",
    alias: "Rear Delt",
    category: "machine",
    splits: ["shoulder_tri"],
  },
  // 하체
  {
    id: "hack_squat",
    name: "핵스쿼트",
    alias: "Hack Squat",
    category: "machine",
    splits: ["leg_a"],
    notes:
      "발을 플랫폼 위쪽으로 한 칸, 어깨 패드는 승모근 위(등 상부), 2~3초 컨트롤 하강, 발살바 호흡 철저히.",
  },
  {
    id: "leg_press",
    name: "레그프레스",
    alias: "Leg Press",
    category: "machine",
    splits: ["leg_a", "leg_b"],
  },
  {
    id: "leg_extension",
    name: "레그익스텐션",
    alias: "Leg Extension",
    category: "machine",
    splits: ["leg_a", "leg_b"],
  },
  {
    id: "leg_curl",
    name: "레그컬",
    alias: "Leg Curl",
    category: "machine",
    splits: ["leg_a", "leg_b"],
  },
  {
    id: "barbell_rdl",
    name: "바벨 RDL",
    alias: "Barbell RDL",
    category: "barbell",
    splits: ["leg_b"],
    notes: "스트랩 챙기기",
  },
  {
    id: "crunch_machine",
    name: "크런치 머신",
    alias: "Crunch",
    category: "machine",
    splits: ["leg_a", "leg_b"],
  },
];

// 현재 작업 중량 기반 루틴 (메모리에서 가져옴)
export const SEED_ROUTINES: Routine[] = [
  {
    id: "r_chest_tri",
    splitDay: "chest_tri",
    name: "가슴+삼두",
    updatedAt: Date.now(),
    exercises: [
      {
        exerciseId: "chest_press_machine",
        targetSets: 4,
        targetReps: 12,
        targetWeight: 69,
        isMain: true,
        progressionGoal: "78kg 진입 → 96kg 메인셋 목표",
      },
      {
        exerciseId: "incline_press_machine",
        targetSets: 4,
        targetReps: 12,
        targetWeight: 56,
      },
      {
        exerciseId: "pec_deck",
        targetSets: 3,
        targetReps: 12,
        targetWeight: 38,
        progressionGoal: "트리플 드롭 유지",
      },
      {
        exerciseId: "pushdown",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 51,
        progressionGoal: "PR 유지 + 트리플",
      },
    ],
  },
  {
    id: "r_back_bi",
    splitDay: "back_bi",
    name: "등+이두",
    updatedAt: Date.now(),
    exercises: [
      {
        exerciseId: "lat_pulldown",
        targetSets: 2,
        targetReps: 12,
        targetWeight: 68,
        isMain: true,
        progressionGoal: "73kg 도전",
      },
      {
        exerciseId: "row_machine",
        targetSets: 3,
        targetReps: 10,
        targetWeight: 51,
        progressionGoal: "언더핸드 51kg 도전 중",
      },
      {
        exerciseId: "supported_row",
        targetSets: 3,
        targetReps: 10,
        targetWeight: 54,
      },
      {
        exerciseId: "ez_curl",
        targetSets: 3,
        targetReps: 12,
        targetWeight: 20,
        progressionGoal: "더블드롭 포함",
      },
      {
        exerciseId: "cable_curl",
        targetSets: 1,
        targetReps: 16,
        targetWeight: 25,
        progressionGoal: "더블드롭",
      },
      {
        exerciseId: "hammer_curl",
        targetSets: 2,
        targetReps: 12,
        targetWeight: 30,
      },
    ],
  },
  {
    id: "r_shoulder_tri",
    splitDay: "shoulder_tri",
    name: "어깨+삼두",
    updatedAt: Date.now(),
    exercises: [
      {
        exerciseId: "shoulder_press",
        targetSets: 4,
        targetReps: 12,
        targetWeight: 41,
        isMain: true,
        progressionGoal: "46kg 목표",
      },
      {
        exerciseId: "lateral_raise",
        targetSets: 5,
        targetReps: 20,
        targetWeight: 18,
        progressionGoal: "트리플 드롭 유지",
      },
      {
        exerciseId: "rear_delt",
        targetSets: 1,
        targetReps: 23,
        targetWeight: 25,
        progressionGoal: "트리플(23+12+10)",
      },
      {
        exerciseId: "pushdown",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 51,
      },
    ],
  },
  {
    id: "r_leg_a",
    splitDay: "leg_a",
    name: "하체 A — 핵스쿼트 메인",
    updatedAt: Date.now(),
    exercises: [
      {
        exerciseId: "hack_squat",
        targetSets: 2,
        targetReps: 10,
        targetWeight: 60, // +60kg = 플레이트 양쪽 60kg 추가
        isMain: true,
        progressionGoal: "+60kg×10 2세트 연속",
      },
      {
        exerciseId: "leg_extension",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 38,
        progressionGoal: "마지막 세트 드롭",
      },
      {
        exerciseId: "leg_press",
        targetSets: 3,
        targetReps: 10,
        targetWeight: 109,
      },
      {
        exerciseId: "leg_curl",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 45,
        progressionGoal: "+ 36kg×20 드롭 (PR)",
      },
      {
        exerciseId: "crunch_machine",
        targetSets: 3,
        targetReps: 18,
        targetWeight: 23,
      },
    ],
  },
  {
    id: "r_leg_b",
    splitDay: "leg_b",
    name: "하체 B — 레그프레스 메인",
    updatedAt: Date.now(),
    exercises: [
      {
        exerciseId: "leg_press",
        targetSets: 4,
        targetReps: 10,
        targetWeight: 109,
        isMain: true,
      },
      {
        exerciseId: "barbell_rdl",
        targetSets: 3,
        targetReps: 10,
        progressionGoal: "스트랩 챙겨 첫 세션",
      },
      {
        exerciseId: "leg_extension",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 38,
      },
      {
        exerciseId: "leg_curl",
        targetSets: 3,
        targetReps: 15,
        targetWeight: 45,
      },
      {
        exerciseId: "crunch_machine",
        targetSets: 3,
        targetReps: 18,
        targetWeight: 23,
      },
    ],
  },
];

// 현재 PR — 메모리 기반
const now = Date.now();
const recent = (daysAgo: number) =>
  now - daysAgo * 24 * 60 * 60 * 1000;

export const SEED_PRS: PRRecord[] = [
  { exerciseId: "chest_press_machine", weight: 69, reps: 12, date: recent(2), sessionId: "seed" },
  { exerciseId: "shoulder_press", weight: 41, reps: 15, date: recent(5), sessionId: "seed" },
  { exerciseId: "lat_pulldown", weight: 68, reps: 12, date: recent(7), sessionId: "seed" },
  { exerciseId: "leg_press", weight: 109, reps: 10, date: recent(3), sessionId: "seed" },
  { exerciseId: "hack_squat", weight: 60, reps: 10, date: recent(3), sessionId: "seed" },
  { exerciseId: "pushdown", weight: 51, reps: 15, date: recent(2), sessionId: "seed" },
  { exerciseId: "leg_curl", weight: 45, reps: 15, date: recent(3), sessionId: "seed" },
];

// 다음 세션 자동 추천 — 분할 순환
export const NEXT_SPLIT_ROTATION: SplitDay[] = [
  "chest_tri",
  "back_bi",
  "shoulder_tri",
  "leg_a",
  "chest_tri",
  "back_bi",
  "shoulder_tri",
  "leg_b",
];
