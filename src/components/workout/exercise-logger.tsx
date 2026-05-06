"use client";

import { useState } from "react";
import { Plus, Trash2, Flame, Zap } from "lucide-react";
import { useWorkout } from "@/stores/workout";
import type { RoutineExercise, SetLog } from "@/types/workout";
import { cn } from "@/lib/utils";

interface Props {
  routineExercise: RoutineExercise;
  index: number;
}

export function ExerciseLogger({ routineExercise, index }: Props) {
  const { activeSession, getExercise, getPRForExercise, logSet, removeLastSet } =
    useWorkout();
  const exercise = getExercise(routineExercise.exerciseId);
  const pr = getPRForExercise(routineExercise.exerciseId);
  const logged = activeSession?.exercises.find(
    (e) => e.exerciseId === routineExercise.exerciseId
  );
  const setsDone = logged?.sets ?? [];

  const lastSet = setsDone[setsDone.length - 1];
  const [weight, setWeight] = useState(
    String(
      lastSet?.weight ?? routineExercise.targetWeight ?? pr?.weight ?? 0
    )
  );
  const [reps, setReps] = useState(
    String(lastSet?.reps ?? routineExercise.targetReps)
  );
  const [rpe, setRpe] = useState<string>("");

  if (!exercise) return null;

  const isPRSet =
    setsDone.length > 0 &&
    pr &&
    setsDone.some((s) => s.weight > pr.weight);

  const handleAddSet = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps);
    if (!w || !r || isNaN(w) || isNaN(r)) return;
    const set: SetLog = {
      weight: w,
      reps: r,
      ...(rpe ? { rpe: parseFloat(rpe) } : {}),
      isPR: pr ? w > pr.weight : false,
    };
    logSet(routineExercise.exerciseId, set);
    setRpe("");
  };

  return (
    <div className="border-b border-border last:border-b-0">
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-baseline gap-3">
          <span className="metric text-xs text-text-faint">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-medium">{exercise.name}</h3>
              {routineExercise.isMain && (
                <Flame
                  className="h-3 w-3 text-accent-lift"
                  fill="currentColor"
                />
              )}
              {exercise.injuryFlag && (
                <span
                  title={exercise.injuryFlag}
                  className="text-[10px] uppercase tracking-wider text-warn"
                >
                  ⚠
                </span>
              )}
            </div>
            <p className="metric mt-0.5 text-[11px] text-text-muted">
              목표 {routineExercise.targetWeight ?? "—"}kg ×{" "}
              {routineExercise.targetReps} × {routineExercise.targetSets}
              {pr && (
                <>
                  <span className="text-text-faint"> · </span>
                  PR <span className="text-text-secondary">{pr.weight}kg</span>
                </>
              )}
            </p>
          </div>
        </div>
        <span className="metric text-sm text-text-secondary">
          {setsDone.length}
          <span className="text-text-faint">/{routineExercise.targetSets}</span>
        </span>
      </div>

      {routineExercise.progressionGoal && (
        <p className="px-5 pb-3 text-[11px] text-text-secondary">
          → {routineExercise.progressionGoal}
        </p>
      )}

      {/* Sets done */}
      {setsDone.length > 0 && (
        <div className="px-5 pb-3">
          <div className="grid grid-cols-1 gap-1">
            {setsDone.map((s, i) => (
              <div
                key={i}
                className={cn(
                  "flex items-center justify-between rounded-sm bg-surface-raised px-3 py-2 text-sm",
                  s.isPR && "ring-1 ring-accent-lift/40"
                )}
              >
                <span className="metric text-text-muted text-xs">
                  세트 {i + 1}
                </span>
                <div className="flex items-baseline gap-3">
                  <span className="metric font-medium">
                    {s.weight}
                    <span className="text-text-muted text-xs ml-0.5">kg</span>
                  </span>
                  <span className="metric text-text-secondary">×</span>
                  <span className="metric font-medium">{s.reps}</span>
                  {s.rpe && (
                    <span className="metric text-xs text-text-muted">
                      RPE {s.rpe}
                    </span>
                  )}
                  {s.isPR && (
                    <Zap
                      className="h-3 w-3 text-accent-lift"
                      fill="currentColor"
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Input row */}
      <div className="flex items-stretch gap-2 px-5 pb-5">
        <div className="flex-1">
          <label className="block text-[10px] uppercase tracking-wider text-text-faint mb-1">
            중량 kg
          </label>
          <input
            type="number"
            inputMode="decimal"
            step="0.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="metric w-full rounded-sm border border-border bg-surface-raised px-3 py-2 text-base font-medium text-text focus:border-accent-lift focus:outline-none"
          />
        </div>
        <div className="flex-1">
          <label className="block text-[10px] uppercase tracking-wider text-text-faint mb-1">
            횟수
          </label>
          <input
            type="number"
            inputMode="numeric"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            className="metric w-full rounded-sm border border-border bg-surface-raised px-3 py-2 text-base font-medium text-text focus:border-accent-lift focus:outline-none"
          />
        </div>
        <div className="w-20">
          <label className="block text-[10px] uppercase tracking-wider text-text-faint mb-1">
            RPE
          </label>
          <input
            type="number"
            inputMode="decimal"
            step="0.5"
            min="6"
            max="10"
            placeholder="—"
            value={rpe}
            onChange={(e) => setRpe(e.target.value)}
            className="metric w-full rounded-sm border border-border bg-surface-raised px-3 py-2 text-base font-medium text-text placeholder-text-faint focus:border-accent-lift focus:outline-none"
          />
        </div>
        <div className="flex flex-col justify-end gap-1">
          <button
            onClick={handleAddSet}
            className="rounded-sm bg-accent-lift px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-accent-lift/90"
          >
            <Plus className="h-4 w-4" strokeWidth={3} />
          </button>
          {setsDone.length > 0 && (
            <button
              onClick={() => removeLastSet(routineExercise.exerciseId)}
              className="rounded-sm border border-border bg-surface px-4 py-1.5 text-xs text-text-muted transition-colors hover:border-danger hover:text-danger"
              title="마지막 세트 삭제"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          )}
        </div>
      </div>

      {isPRSet && (
        <div className="border-t border-accent-lift/30 bg-accent-lift/5 px-5 py-2 text-center text-[11px] uppercase tracking-[0.2em] text-accent-lift">
          ⚡ 신기록 갱신
        </div>
      )}
    </div>
  );
}
