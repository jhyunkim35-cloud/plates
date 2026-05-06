"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useWorkout } from "@/stores/workout";
import { SPLIT_LABEL } from "@/types/workout";
import { ExerciseLogger } from "@/components/workout/exercise-logger";
import { ChevronLeft, X, Check, Clock } from "lucide-react";

export default function LogPage() {
  const router = useRouter();
  const {
    activeSession,
    nextSplit,
    getRoutineForDay,
    startSession,
    endSession,
    cancelSession,
  } = useWorkout();

  const [elapsed, setElapsed] = useState("0:00");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  // 세션 자동 시작
  useEffect(() => {
    if (!hydrated) return;
    if (!activeSession) {
      const day = nextSplit();
      const r = getRoutineForDay(day);
      startSession(day, r?.id);
    }
  }, [hydrated, activeSession, nextSplit, getRoutineForDay, startSession]);

  // 경과 시간
  useEffect(() => {
    if (!activeSession) return;
    const update = () => {
      const ms = Date.now() - activeSession.startedAt;
      const mins = Math.floor(ms / 60000);
      const secs = Math.floor((ms % 60000) / 1000);
      setElapsed(`${mins}:${String(secs).padStart(2, "0")}`);
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, [activeSession]);

  if (!hydrated || !activeSession) {
    return (
      <div className="mx-auto max-w-2xl px-5 pt-12 text-center text-text-muted">
        로딩...
      </div>
    );
  }

  const routine = activeSession.routineId
    ? getRoutineForDay(activeSession.splitDay)
    : null;

  const totalSetsTarget = routine?.exercises.reduce(
    (sum, e) => sum + e.targetSets,
    0
  ) ?? 0;
  const totalSetsDone = activeSession.exercises.reduce(
    (sum, e) => sum + e.sets.length,
    0
  );

  const handleEnd = () => {
    if (totalSetsDone === 0) {
      cancelSession();
    } else {
      endSession();
    }
    router.push("/workout");
  };

  const handleCancel = () => {
    if (
      totalSetsDone > 0 &&
      !confirm("기록한 세트가 있는데 진짜 취소할거?")
    )
      return;
    cancelSession();
    router.push("/workout");
  };

  return (
    <div className="mx-auto max-w-2xl pb-8">
      {/* Sticky header */}
      <header className="sticky top-0 z-30 border-b border-border bg-bg/95 backdrop-blur-md">
        <div className="flex items-center justify-between px-5 py-3">
          <button
            onClick={() => router.push("/workout")}
            className="flex h-9 w-9 items-center justify-center rounded-sm text-text-muted transition-colors hover:text-text"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-muted">
              세션
            </p>
            <p className="text-sm font-semibold">
              {SPLIT_LABEL[activeSession.splitDay]}
            </p>
          </div>
          <button
            onClick={handleCancel}
            className="flex h-9 w-9 items-center justify-center rounded-sm text-text-muted transition-colors hover:text-danger"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between px-5 pb-3">
          <div className="flex items-center gap-1.5 text-text-muted">
            <Clock className="h-3 w-3" />
            <span className="metric text-xs">{elapsed}</span>
          </div>
          <span className="metric text-xs text-text-muted">
            {totalSetsDone}
            <span className="text-text-faint">/{totalSetsTarget} 세트</span>
          </span>
        </div>
        <div className="h-0.5 bg-border">
          <div
            className="h-full bg-accent-lift transition-all"
            style={{
              width: `${
                totalSetsTarget > 0
                  ? Math.min(100, (totalSetsDone / totalSetsTarget) * 100)
                  : 0
              }%`,
            }}
          />
        </div>
      </header>

      {/* Exercise list */}
      {routine ? (
        <div>
          {routine.exercises.map((re, i) => (
            <ExerciseLogger
              key={`${re.exerciseId}_${i}`}
              routineExercise={re}
              index={i}
            />
          ))}
        </div>
      ) : (
        <div className="px-5 pt-8 text-text-muted">루틴이 없음.</div>
      )}

      {/* Finish button */}
      <div className="px-5 pt-6">
        <button
          onClick={handleEnd}
          disabled={totalSetsDone === 0}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-accent-lift py-4 text-sm font-semibold uppercase tracking-[0.16em] text-black transition-colors hover:bg-accent-lift/90 disabled:bg-surface-raised disabled:text-text-faint"
        >
          <Check className="h-4 w-4" strokeWidth={3} />
          세션 종료
        </button>
      </div>
    </div>
  );
}
