"use client";

import Link from "next/link";
import { useWorkout } from "@/stores/workout";
import { SPLIT_LABEL, SPLIT_ORDER } from "@/types/workout";
import { ArrowRight, Play, History, Calendar } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

export default function WorkoutPage() {
  const { sessions, nextSplit, getRoutineForDay, activeSession } =
    useWorkout();
  const next = nextSplit();
  const recentSessions = [...sessions].reverse().slice(0, 5);

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
          Workout
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">운동</h1>
      </header>

      {/* Active session resume */}
      {activeSession && (
        <Link
          href="/workout/log"
          className="group mb-4 block rounded-lg border border-accent-lift/40 bg-accent-lift/10 p-4 transition-colors hover:bg-accent-lift/15"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-accent-lift">
                진행 중
              </p>
              <p className="mt-1 font-medium">
                {SPLIT_LABEL[activeSession.splitDay]} · {activeSession.exercises.length}개 운동 기록 중
              </p>
            </div>
            <ArrowRight className="h-5 w-5 text-accent-lift transition-transform group-hover:translate-x-0.5" />
          </div>
        </Link>
      )}

      {/* Start next session */}
      <Link
        href="/workout/log"
        className="group block overflow-hidden rounded-lg border border-border bg-surface transition-colors hover:border-border-strong"
      >
        <div className="flex items-center justify-between border-b border-border px-5 py-3">
          <span className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            다음 추천 분할
          </span>
          <Play className="h-3.5 w-3.5 text-accent-lift" fill="currentColor" />
        </div>
        <div className="flex items-center justify-between px-5 py-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              {SPLIT_LABEL[next]}
            </h2>
            <p className="mt-1 text-xs text-text-muted">
              {getRoutineForDay(next)?.exercises.length}개 운동 ·{" "}
              {getRoutineForDay(next)?.exercises.reduce(
                (sum, e) => sum + e.targetSets,
                0
              )}
              세트
            </p>
          </div>
          <ArrowRight className="h-5 w-5 text-text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-text" />
        </div>
      </Link>

      {/* Routines */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            루틴
          </h2>
          <Link
            href="/workout/routines"
            className="text-xs text-text-secondary transition-colors hover:text-text"
          >
            편집 →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {SPLIT_ORDER.map((day) => {
            const r = getRoutineForDay(day);
            if (!r) return null;
            return (
              <div
                key={day}
                className="flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">{SPLIT_LABEL[day]}</p>
                  <p className="text-[11px] text-text-muted">
                    {r.exercises.length}개 운동
                  </p>
                </div>
                {day === next && (
                  <span className="rounded-sm bg-accent-lift/15 px-2 py-0.5 text-[10px] uppercase tracking-wider text-accent-lift">
                    다음
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent history */}
      <section className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            최근 세션
          </h2>
          <Link
            href="/workout/history"
            className="text-xs text-text-secondary transition-colors hover:text-text"
          >
            전체 →
          </Link>
        </div>
        {recentSessions.length === 0 ? (
          <div className="rounded-md border border-dashed border-border bg-surface/40 px-4 py-6 text-center">
            <History className="mx-auto h-4 w-4 text-text-muted" />
            <p className="mt-2 text-xs text-text-muted">
              아직 기록된 세션 없음
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {recentSessions.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between rounded-md border border-border bg-surface px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium">
                    {SPLIT_LABEL[s.splitDay]}
                  </p>
                  <p className="metric mt-0.5 text-[11px] text-text-muted">
                    {formatDateTime(s.startedAt)} ·{" "}
                    {s.exercises.reduce((sum, e) => sum + e.sets.length, 0)}세트
                  </p>
                </div>
                <Calendar className="h-3.5 w-3.5 text-text-muted" />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
