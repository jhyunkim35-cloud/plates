"use client";

import { useWorkout } from "@/stores/workout";
import { SPLIT_LABEL } from "@/types/workout";
import Link from "next/link";
import { ChevronLeft, Trophy } from "lucide-react";
import { formatDate, formatDateTime } from "@/lib/utils";

export default function HistoryPage() {
  const { sessions, prs, getExercise } = useWorkout();

  // PR 정렬 — 최신순
  const sortedPRs = [...prs].sort((a, b) => b.date - a.date);
  const recentSessions = [...sessions].reverse();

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
        <h1 className="text-3xl font-semibold tracking-tight">기록</h1>
      </header>

      <section className="mb-8">
        <h2 className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-text-muted">
          <Trophy className="h-3 w-3" />
          PR
        </h2>
        <div className="overflow-hidden rounded-md border border-border bg-surface">
          {sortedPRs.map((pr, i) => {
            const ex = getExercise(pr.exerciseId);
            if (!ex) return null;
            return (
              <div
                key={pr.exerciseId}
                className={`flex items-center justify-between px-4 py-3 ${
                  i !== sortedPRs.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div>
                  <p className="text-sm font-medium">{ex.name}</p>
                  <p className="metric mt-0.5 text-[11px] text-text-muted">
                    {formatDate(pr.date)}
                  </p>
                </div>
                <div className="text-right">
                  <span className="metric text-lg font-semibold text-accent-lift">
                    {pr.weight}
                    <span className="text-text-muted text-xs ml-0.5">kg</span>
                  </span>
                  <span className="metric text-xs text-text-muted ml-2">
                    × {pr.reps}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-[11px] uppercase tracking-[0.18em] text-text-muted">
          세션
        </h2>
        {recentSessions.length === 0 ? (
          <div className="rounded-md border border-dashed border-border bg-surface/40 px-4 py-8 text-center text-xs text-text-muted">
            기록된 세션 없음
          </div>
        ) : (
          <div className="overflow-hidden rounded-md border border-border bg-surface">
            {recentSessions.map((s, i) => (
              <div
                key={s.id}
                className={`px-4 py-3 ${
                  i !== recentSessions.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">
                    {SPLIT_LABEL[s.splitDay]}
                  </p>
                  <p className="metric text-[11px] text-text-muted">
                    {formatDateTime(s.startedAt)}
                  </p>
                </div>
                <p className="metric mt-1 text-[11px] text-text-muted">
                  {s.exercises.length}개 운동 ·{" "}
                  {s.exercises.reduce((sum, e) => sum + e.sets.length, 0)}세트
                  {s.endedAt && (
                    <>
                      {" · "}
                      {Math.round((s.endedAt - s.startedAt) / 60000)}분
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
