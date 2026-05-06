"use client";

import Link from "next/link";
import { useWorkout } from "@/stores/workout";
import { SPLIT_LABEL } from "@/types/workout";
import { ArrowRight, Flame, Beef, Refrigerator } from "lucide-react";

export default function TodayPage() {
  const { nextSplit, getRoutineForDay, prs, getExercise, sessions } =
    useWorkout();

  const today = nextSplit();
  const routine = getRoutineForDay(today);
  const mainLift = routine?.exercises.find((e) => e.isMain);
  const mainExercise = mainLift ? getExercise(mainLift.exerciseId) : null;
  const mainPR = mainLift ? prs.find((p) => p.exerciseId === mainLift.exerciseId) : null;

  // 식단 더미
  const proteinTarget = 140;
  const proteinSoFar = 0;

  // 인벤토리 더미 — 임박 재료
  const expiringSoon = 3;

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-8">
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
          {new Date().toLocaleDateString("ko-KR", {
            month: "long",
            day: "numeric",
            weekday: "long",
          })}
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          오늘
        </h1>
      </header>

      {/* Workout card — large */}
      <Link
        href="/workout"
        className="group block overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-border-strong"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <div className="flex items-center gap-2">
            <Flame className="h-3.5 w-3.5 text-accent-lift" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
              다음 운동
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-wider text-text-faint">
            세션 {sessions.length + 1}
          </span>
        </div>

        <div className="px-5 py-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-2xl font-semibold tracking-tight">
              {SPLIT_LABEL[today]}
            </h2>
            <ArrowRight className="h-5 w-5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-text" />
          </div>

          {mainExercise && mainLift && (
            <div className="mt-6 border-t border-border pt-5">
              <p className="text-[11px] uppercase tracking-wider text-text-muted">
                메인 리프트
              </p>
              <p className="mt-1.5 text-lg font-medium">{mainExercise.name}</p>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="metric text-4xl font-semibold text-accent-lift">
                  {mainLift.targetWeight}
                  <span className="text-base text-text-muted ml-1">kg</span>
                </span>
                <span className="metric text-text-muted">
                  × {mainLift.targetReps} × {mainLift.targetSets}세트
                </span>
              </div>
              {mainLift.progressionGoal && (
                <p className="mt-2 text-xs text-text-secondary">
                  → {mainLift.progressionGoal}
                </p>
              )}
              {mainPR && (
                <p className="mt-1 text-[11px] uppercase tracking-wider text-text-faint">
                  현재 PR · <span className="metric">{mainPR.weight}kg × {mainPR.reps}</span>
                </p>
              )}
            </div>
          )}
        </div>
      </Link>

      {/* Quick stats row */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Link
          href="/meals"
          className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong"
        >
          <div className="flex items-center gap-1.5">
            <Beef className="h-3 w-3 text-accent-food" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-text-muted">
              단백질
            </span>
          </div>
          <p className="mt-2.5 metric">
            <span className="text-2xl font-semibold text-text-secondary">
              {proteinSoFar}
            </span>
            <span className="text-text-faint mx-1">/</span>
            <span className="text-base text-text-muted">{proteinTarget}g</span>
          </p>
          <div className="mt-2.5 h-0.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full bg-accent-food"
              style={{
                width: `${Math.min(100, (proteinSoFar / proteinTarget) * 100)}%`,
              }}
            />
          </div>
        </Link>

        <Link
          href="/pantry"
          className="rounded-lg border border-border bg-surface p-4 transition-colors hover:border-border-strong"
        >
          <div className="flex items-center gap-1.5">
            <Refrigerator className="h-3 w-3 text-warn" />
            <span className="text-[10px] uppercase tracking-[0.16em] text-text-muted">
              임박 재료
            </span>
          </div>
          <p className="mt-2.5 metric">
            <span className="text-2xl font-semibold text-warn">
              {expiringSoon}
            </span>
            <span className="text-text-muted ml-1.5 text-sm">개</span>
          </p>
          <p className="mt-2 text-[11px] text-text-faint">3일 이내 소진</p>
        </Link>
      </div>

      <div className="mt-8 rounded-lg border border-dashed border-border-strong bg-surface/40 p-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-text-muted">
          프로토타입 안내
        </p>
        <p className="mt-2 text-sm text-text-secondary">
          v0: 운동 트래킹은 풀 동작. 식단/재료/가격은 UI 셸 + 목데이터.
          백엔드는 Supabase 연결 후 가동.
        </p>
      </div>
    </div>
  );
}
