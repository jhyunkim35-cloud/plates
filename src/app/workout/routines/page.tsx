"use client";

import { useWorkout } from "@/stores/workout";
import { SPLIT_LABEL, SPLIT_ORDER } from "@/types/workout";
import Link from "next/link";
import { ChevronLeft, Flame } from "lucide-react";

export default function RoutinesPage() {
  const { routines, getExercise } = useWorkout();

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-6">
        <Link
          href="/workout"
          className="mb-4 inline-flex items-center gap-1 text-xs text-text-muted transition-colors hover:text-text"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          운동
        </Link>
        <h1 className="text-3xl font-semibold tracking-tight">루틴</h1>
        <p className="mt-1 text-xs text-text-muted">
          분할 5종. v1에서 인라인 편집 추가 예정.
        </p>
      </header>

      <div className="space-y-6">
        {SPLIT_ORDER.map((day) => {
          const r = routines.find((x) => x.splitDay === day);
          if (!r) return null;
          return (
            <section key={day}>
              <h2 className="mb-3 text-[11px] uppercase tracking-[0.18em] text-text-muted">
                {SPLIT_LABEL[day]}
              </h2>
              <div className="overflow-hidden rounded-md border border-border bg-surface">
                {r.exercises.map((re, i) => {
                  const ex = getExercise(re.exerciseId);
                  if (!ex) return null;
                  return (
                    <div
                      key={i}
                      className={`px-4 py-3 ${
                        i !== r.exercises.length - 1
                          ? "border-b border-border"
                          : ""
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium">{ex.name}</p>
                          {re.isMain && (
                            <Flame
                              className="h-3 w-3 text-accent-lift"
                              fill="currentColor"
                            />
                          )}
                        </div>
                        <p className="metric text-xs text-text-secondary">
                          {re.targetWeight ?? "—"}kg × {re.targetReps} ×{" "}
                          {re.targetSets}
                        </p>
                      </div>
                      {re.progressionGoal && (
                        <p className="mt-1 text-[11px] text-text-secondary">
                          → {re.progressionGoal}
                        </p>
                      )}
                      {ex.notes && (
                        <p className="mt-1 text-[11px] text-text-faint">
                          {ex.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
