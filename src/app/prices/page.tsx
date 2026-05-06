"use client";

import { TrendingDown, TrendingUp, Tag, Store, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface MockPrice {
  id: string;
  name: string;
  store: "coupang" | "emart" | "lottemart" | "thirimall" | "traders";
  storeLabel: string;
  price: number;
  unit: string; // 100g당, 1kg당 등
  per100g?: number; // 단백질 단가 비교용
  protein?: number; // 100g당 단백질
  trend: "down" | "up" | "flat";
  pctChange: number; // 전주 대비
  isSale?: boolean;
  saleEnds?: string;
}

const MOCK_PRICES: MockPrice[] = [
  {
    id: "p1",
    name: "브라질산 닭가슴살 2kg",
    store: "coupang",
    storeLabel: "쿠팡",
    price: 14900,
    unit: "2kg",
    per100g: 745,
    protein: 23,
    trend: "down",
    pctChange: -8,
    isSale: true,
  },
  {
    id: "p2",
    name: "한우 국거리 1등급",
    store: "emart",
    storeLabel: "이마트",
    price: 19880,
    unit: "100g",
    per100g: 19880,
    trend: "down",
    pctChange: -30,
    isSale: true,
    saleEnds: "5/6 (수)",
  },
  {
    id: "p3",
    name: "냉동 연어 필렛 500g",
    store: "traders",
    storeLabel: "트레이더스",
    price: 11900,
    unit: "500g",
    per100g: 2380,
    protein: 22,
    trend: "flat",
    pctChange: 0,
  },
  {
    id: "p4",
    name: "그릭 요거트 950g",
    store: "thirimall",
    storeLabel: "떠리몰",
    price: 4900,
    unit: "950g",
    per100g: 516,
    protein: 10,
    trend: "down",
    pctChange: -22,
    isSale: true,
    saleEnds: "재고 한정",
  },
  {
    id: "p5",
    name: "달걀 30구",
    store: "lottemart",
    storeLabel: "롯데마트",
    price: 6980,
    unit: "30구",
    trend: "up",
    pctChange: 5,
  },
  {
    id: "p6",
    name: "두부 (부침/찌개)",
    store: "coupang",
    storeLabel: "쿠팡",
    price: 1980,
    unit: "300g",
    per100g: 660,
    protein: 9,
    trend: "flat",
    pctChange: 0,
  },
];

export default function PricesPage() {
  const sales = MOCK_PRICES.filter((p) => p.isSale);
  const others = MOCK_PRICES.filter((p) => !p.isSale);

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
          Prices
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">가격</h1>
        <p className="mt-1.5 text-xs text-text-muted">
          최근 갱신 · 5/6 (수) 03:00
        </p>
      </header>

      {/* Store filter */}
      <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {[
          "전체",
          "쿠팡",
          "이마트",
          "롯데마트",
          "트레이더스",
          "떠리몰",
        ].map((s, i) => (
          <button
            key={s}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors",
              i === 0
                ? "border-text bg-text text-bg"
                : "border-border bg-surface text-text-secondary hover:border-border-strong"
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Sales */}
      <section className="mb-6">
        <h2 className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-accent-lift">
          <Tag className="h-3 w-3" />
          이번 주 세일
        </h2>
        <div className="grid grid-cols-1 gap-2">
          {sales.map((p) => (
            <PriceCard key={p.id} price={p} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-text-muted">
          <Store className="h-3 w-3" />
          관심 상품 추적
        </h2>
        <div className="grid grid-cols-1 gap-2">
          {others.map((p) => (
            <PriceCard key={p.id} price={p} />
          ))}
        </div>
      </section>

      <p className="mt-8 text-[11px] text-text-faint">
        * 목데이터. v1에서 이마트/롯데마트 전단 자동 파싱 + 영수증 OCR 가동.
      </p>
    </div>
  );
}

function PriceCard({ price }: { price: MockPrice }) {
  const trendColor =
    price.trend === "down"
      ? "text-fresh"
      : price.trend === "up"
        ? "text-danger"
        : "text-text-muted";
  const TrendIcon =
    price.trend === "down"
      ? TrendingDown
      : price.trend === "up"
        ? TrendingUp
        : null;

  return (
    <div className="rounded-md border border-border bg-surface p-4 transition-colors hover:border-border-strong">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-text-muted">
              {price.storeLabel}
            </span>
            {price.isSale && (
              <span className="rounded-sm bg-accent-lift/15 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-accent-lift">
                세일
              </span>
            )}
          </div>
          <h3 className="mt-1 text-sm font-medium">{price.name}</h3>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="metric text-lg font-semibold">
              ₩{price.price.toLocaleString()}
            </span>
            <span className="metric text-[11px] text-text-muted">
              / {price.unit}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
            {price.per100g && (
              <span className="metric text-text-muted">
                100g당 ₩{price.per100g.toLocaleString()}
              </span>
            )}
            {price.protein && (
              <span className="metric text-accent-food">
                단백질 {price.protein}g/100g
              </span>
            )}
            {TrendIcon && price.pctChange !== 0 && (
              <span className={cn("metric flex items-center gap-0.5", trendColor)}>
                <TrendIcon className="h-2.5 w-2.5" />
                {price.pctChange > 0 ? "+" : ""}
                {price.pctChange}%
              </span>
            )}
            {price.saleEnds && (
              <span className="text-warn">~ {price.saleEnds}</span>
            )}
          </div>
        </div>
        <ChevronRight className="h-4 w-4 shrink-0 text-text-muted" />
      </div>
    </div>
  );
}
