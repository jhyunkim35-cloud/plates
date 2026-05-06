"use client";

import { Beef, Clock, Flame, Star, Plus } from "lucide-react";

interface MockRecipe {
  id: string;
  name: string;
  cuisine: "korean" | "italian" | "greek" | "indian" | "french";
  cuisineLabel: string;
  protein: number;
  kcal: number;
  cookMin: number;
  difficulty: 1 | 2 | 3;
  cost: number; // 1인분 추정
  tags: string[];
}

const MOCK_RECIPES: MockRecipe[] = [
  {
    id: "r1",
    name: "닭가슴살 라구 파스타",
    cuisine: "italian",
    cuisineLabel: "이탈리안",
    protein: 48,
    kcal: 620,
    cookMin: 25,
    difficulty: 2,
    cost: 4200,
    tags: ["대량조리", "냉동가능"],
  },
  {
    id: "r2",
    name: "그릭 요거트 닭가슴살 볼",
    cuisine: "greek",
    cuisineLabel: "그릭",
    protein: 52,
    kcal: 480,
    cookMin: 15,
    difficulty: 1,
    cost: 5100,
    tags: ["에어프라이어", "단백질↑"],
  },
  {
    id: "r3",
    name: "탄두리 치킨 라이스볼",
    cuisine: "indian",
    cuisineLabel: "인도",
    protein: 45,
    kcal: 580,
    cookMin: 30,
    difficulty: 2,
    cost: 4800,
    tags: ["향신료 학습"],
  },
  {
    id: "r4",
    name: "소고기 미역국 + 현미밥",
    cuisine: "korean",
    cuisineLabel: "한식",
    protein: 38,
    kcal: 540,
    cookMin: 20,
    difficulty: 1,
    cost: 3600,
    tags: ["대량조리", "소분냉동"],
  },
  {
    id: "r5",
    name: "수비드 닭가슴살 + 채소구이",
    cuisine: "french",
    cuisineLabel: "프렌치 베이스",
    protein: 54,
    kcal: 460,
    cookMin: 65,
    difficulty: 2,
    cost: 4400,
    tags: ["수비드", "주말 대량"],
  },
  {
    id: "r6",
    name: "삼치 데리야끼 + 두부조림",
    cuisine: "korean",
    cuisineLabel: "한식",
    protein: 42,
    kcal: 510,
    cookMin: 22,
    difficulty: 2,
    cost: 4900,
    tags: ["오메가3"],
  },
];

export default function MealsPage() {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
          Meals
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">식단</h1>
      </header>

      {/* Today's protein progress */}
      <div className="mb-6 rounded-lg border border-border bg-surface p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Beef className="h-3.5 w-3.5 text-accent-food" />
            <span className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
              오늘 단백질
            </span>
          </div>
          <span className="metric text-xs text-text-muted">목표 140g</span>
        </div>
        <p className="metric mt-3 text-3xl font-semibold">
          0
          <span className="text-text-muted text-base ml-1">g</span>
        </p>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-border">
          <div className="h-full bg-accent-food" style={{ width: "0%" }} />
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-sm border border-border bg-surface-raised py-2.5 text-xs font-medium text-text transition-colors hover:border-accent-food hover:text-accent-food">
          <Plus className="h-3.5 w-3.5" />
          식사 추가
        </button>
      </div>

      {/* Recipe browse */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-text-muted">
            오늘 추천 레시피
          </h2>
          <button className="text-xs text-text-secondary transition-colors hover:text-text">
            필터 →
          </button>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {MOCK_RECIPES.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>

      <p className="mt-8 text-[11px] text-text-faint">
        * 목데이터. v1에서 재료 인벤토리 + 가격 DB 기반 자동 추천 가동.
      </p>
    </div>
  );
}

function RecipeCard({ recipe }: { recipe: MockRecipe }) {
  const cuisineColor: Record<MockRecipe["cuisine"], string> = {
    korean: "text-accent-food",
    italian: "text-accent-food",
    greek: "text-fresh",
    indian: "text-warn",
    french: "text-text-secondary",
  };

  return (
    <div className="rounded-md border border-border bg-surface p-4 transition-colors hover:border-border-strong">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span
              className={`text-[10px] uppercase tracking-[0.16em] ${
                cuisineColor[recipe.cuisine]
              }`}
            >
              {recipe.cuisineLabel}
            </span>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-2.5 w-2.5 ${
                    i < recipe.difficulty
                      ? "text-text-secondary"
                      : "text-text-faint"
                  }`}
                  fill={i < recipe.difficulty ? "currentColor" : "none"}
                />
              ))}
            </div>
          </div>
          <h3 className="mt-1 font-medium">{recipe.name}</h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-text-muted">
            <span className="metric flex items-center gap-1">
              <Beef className="h-2.5 w-2.5 text-accent-food" />
              {recipe.protein}g
            </span>
            <span className="metric flex items-center gap-1">
              <Flame className="h-2.5 w-2.5" />
              {recipe.kcal}kcal
            </span>
            <span className="metric flex items-center gap-1">
              <Clock className="h-2.5 w-2.5" />
              {recipe.cookMin}분
            </span>
            <span className="metric">
              ₩{recipe.cost.toLocaleString()}
            </span>
          </div>
          {recipe.tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {recipe.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-sm bg-surface-raised px-1.5 py-0.5 text-[10px] text-text-secondary"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
