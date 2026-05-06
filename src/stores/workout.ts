"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  Exercise,
  Routine,
  Session,
  ExerciseLog,
  SetLog,
  PRRecord,
  SplitDay,
} from "@/types/workout";
import {
  SEED_EXERCISES,
  SEED_ROUTINES,
  SEED_PRS,
  NEXT_SPLIT_ROTATION,
} from "@/lib/seed";

interface WorkoutState {
  exercises: Exercise[];
  routines: Routine[];
  sessions: Session[];
  prs: PRRecord[];
  // 분할 사이클 진행도
  splitCursor: number;
  // 진행 중 세션
  activeSession: Session | null;

  // 세션 시작 / 종료
  startSession: (splitDay: SplitDay, routineId?: string) => void;
  endSession: (note?: string) => void;
  cancelSession: () => void;

  // 세트 로그
  logSet: (exerciseId: string, set: SetLog) => void;
  removeLastSet: (exerciseId: string) => void;
  updateExerciseNote: (exerciseId: string, note: string) => void;

  // 루틴 편집
  upsertRoutine: (routine: Routine) => void;

  // 다음 추천 분할
  nextSplit: () => SplitDay;
  advanceSplit: () => void;

  // 헬퍼
  getRoutineForDay: (day: SplitDay) => Routine | undefined;
  getExercise: (id: string) => Exercise | undefined;
  getPRForExercise: (id: string) => PRRecord | undefined;
}

export const useWorkout = create<WorkoutState>()(
  persist(
    (set, get) => ({
      exercises: SEED_EXERCISES,
      routines: SEED_ROUTINES,
      sessions: [],
      prs: SEED_PRS,
      splitCursor: 0,
      activeSession: null,

      startSession: (splitDay, routineId) => {
        const session: Session = {
          id: `s_${Date.now()}`,
          splitDay,
          routineId,
          startedAt: Date.now(),
          exercises: [],
        };
        set({ activeSession: session });
      },

      endSession: (note) => {
        const active = get().activeSession;
        if (!active) return;
        const finished: Session = {
          ...active,
          endedAt: Date.now(),
          note,
        };
        // PR 갱신 체크
        const newPRs = [...get().prs];
        for (const exLog of finished.exercises) {
          const best = exLog.sets.reduce<SetLog | null>(
            (max, s) => (!max || s.weight > max.weight ? s : max),
            null
          );
          if (!best) continue;
          const existingPR = newPRs.find(
            (p) => p.exerciseId === exLog.exerciseId
          );
          if (!existingPR || best.weight > existingPR.weight) {
            const idx = newPRs.findIndex(
              (p) => p.exerciseId === exLog.exerciseId
            );
            const record: PRRecord = {
              exerciseId: exLog.exerciseId,
              weight: best.weight,
              reps: best.reps,
              date: finished.endedAt!,
              sessionId: finished.id,
            };
            if (idx >= 0) newPRs[idx] = record;
            else newPRs.push(record);
          }
        }
        set({
          activeSession: null,
          sessions: [...get().sessions, finished],
          prs: newPRs,
          splitCursor: (get().splitCursor + 1) % NEXT_SPLIT_ROTATION.length,
        });
      },

      cancelSession: () => set({ activeSession: null }),

      logSet: (exerciseId, setLog) => {
        const active = get().activeSession;
        if (!active) return;
        const exercises = [...active.exercises];
        const existingIdx = exercises.findIndex(
          (e) => e.exerciseId === exerciseId
        );
        if (existingIdx >= 0) {
          exercises[existingIdx] = {
            ...exercises[existingIdx],
            sets: [...exercises[existingIdx].sets, setLog],
          };
        } else {
          exercises.push({ exerciseId, sets: [setLog] });
        }
        set({ activeSession: { ...active, exercises } });
      },

      removeLastSet: (exerciseId) => {
        const active = get().activeSession;
        if (!active) return;
        const exercises = active.exercises.map((e) =>
          e.exerciseId === exerciseId
            ? { ...e, sets: e.sets.slice(0, -1) }
            : e
        );
        set({ activeSession: { ...active, exercises } });
      },

      updateExerciseNote: (exerciseId, note) => {
        const active = get().activeSession;
        if (!active) return;
        const exercises = active.exercises.map((e) =>
          e.exerciseId === exerciseId ? { ...e, note } : e
        );
        set({ activeSession: { ...active, exercises } });
      },

      upsertRoutine: (routine) => {
        const idx = get().routines.findIndex((r) => r.id === routine.id);
        const routines = [...get().routines];
        if (idx >= 0) routines[idx] = { ...routine, updatedAt: Date.now() };
        else routines.push({ ...routine, updatedAt: Date.now() });
        set({ routines });
      },

      nextSplit: () => {
        const cursor = get().splitCursor;
        return NEXT_SPLIT_ROTATION[cursor % NEXT_SPLIT_ROTATION.length];
      },

      advanceSplit: () => {
        set({
          splitCursor:
            (get().splitCursor + 1) % NEXT_SPLIT_ROTATION.length,
        });
      },

      getRoutineForDay: (day) =>
        get().routines.find((r) => r.splitDay === day),

      getExercise: (id) => get().exercises.find((e) => e.id === id),

      getPRForExercise: (id) =>
        get().prs.find((p) => p.exerciseId === id),
    }),
    {
      name: "plates-workout-v1",
      storage: createJSONStorage(() => {
        if (typeof window === "undefined") {
          return {
            getItem: () => null,
            setItem: () => {},
            removeItem: () => {},
          };
        }
        return localStorage;
      }),
    }
  )
);
