"use client";

import { Plus, Refrigerator, Snowflake, Box } from "lucide-react";
import { cn } from "@/lib/utils";

type StorageType = "fridge" | "freezer" | "pantry";

interface MockItem {
  id: string;
  name: string;
  qty: string;
  storage: StorageType;
  daysLeft: number; // 음수면 만료
  protein?: number; // 100g당
}

const MOCK_INVENTORY: MockItem[] = [
  { id: "i1", name: "닭가슴살 (트레이더스)", qty: "1.2kg", storage: "freezer", daysLeft: 45, protein: 23 },
  { id: "i2", name: "그릭 요거트 950g", qty: "320g 남음", storage: "fridge", daysLeft: 5, protein: 10 },
  { id: "i3", name: "달걀 30구", qty: "18개 남음", storage: "fridge", daysLeft: 12, protein: 13 },
  { id: "i4", name: "현미밥 소분 (자체)", qty: "8팩", storage: "freezer", daysLeft: 25 },
  { id: "i5", name: "방울토마토", qty: "300g", storage: "fridge", daysLeft: 2 },
  { id: "i6", name: "라구 소스 (자체 배치)", qty: "4팩", storage: "freezer", daysLeft: 60 },
  { id: "i7", name: "두부 부침용", qty: "1모", storage: "fridge", daysLeft: 1, protein: 9 },
  { id: "i8", name: "올리브오일", qty: "500ml", storage: "pantry", daysLeft: 180 },
  { id: "i9", name: "현미 2kg", qty: "1.4kg", storage: "pantry", daysLeft: 90 },
  { id: "i10", name: "참치캔 4개입", qty: "3개", storage: "pantry", daysLeft: 365, protein: 25 },
];

const STORAGE_META: Record<StorageType, { label: string; icon: typeof Box }> = {
  fridge: { label: "냉장", icon: Refrigerator },
  freezer: { label: "냉동", icon: Snowflake },
  pantry: { label: "팬트리", icon: Box },
};

export default function PantryPage() {
  const expiring = MOCK_INVENTORY.filter((i) => i.daysLeft <= 3);
  const fridge = MOCK_INVENTORY.filter((i) => i.storage === "fridge");
  const freezer = MOCK_INVENTORY.filter((i) => i.storage === "freezer");
  const pantry = MOCK_INVENTORY.filter((i) => i.storage === "pantry");

  return (
    <div className="mx-auto max-w-2xl px-5 pb-8">
      <header className="pt-6 pb-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-text-muted">
          Pantry
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">재료</h1>
      </header>

      <button className="mb-6 flex w-full items-center justify-center gap-2 rounded-md border border-border bg-surface py-3 text-sm font-medium transition-colors hover:border-accent-food hover:text-accent-food">
        <Plus className="h-4 w-4" />
        재료 추가 · 영수증 스캔
      </button>

      {/* Expiring soon */}
      {expiring.length > 0 && (
        <section className="mb-6">
          <h2 className="mb-3 text-[11px] uppercase tracking-[0.18em] text-warn">
            ⚠ 임박 — 3일 이내
          </h2>
          <div className="overflow-hidden rounded-md border border-warn/30 bg-warn/5">
            {expiring.map((item, i) => (
              <ItemRow
                key={item.id}
                item={item}
                last={i === expiring.length - 1}
              />
            ))}
          </div>
        </section>
      )}

      <Section
        title="냉장"
        items={fridge.filter((i) => i.daysLeft > 3)}
        meta={STORAGE_META.fridge}
      />
      <Section title="냉동" items={freezer} meta={STORAGE_META.freezer} />
      <Section title="팬트리" items={pantry} meta={STORAGE_META.pantry} />

      <p className="mt-8 text-[11px] text-text-faint">
        * 목데이터. v1에서 영수증 OCR + 자동 차감(레시피 사용 시) 가동.
      </p>
    </div>
  );
}

function Section({
  title,
  items,
  meta,
}: {
  title: string;
  items: MockItem[];
  meta: { label: string; icon: typeof Box };
}) {
  if (items.length === 0) return null;
  const Icon = meta.icon;
  return (
    <section className="mb-6">
      <h2 className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-text-muted">
        <Icon className="h-3 w-3" />
        {title} <span className="text-text-faint">· {items.length}</span>
      </h2>
      <div className="overflow-hidden rounded-md border border-border bg-surface">
        {items.map((item, i) => (
          <ItemRow key={item.id} item={item} last={i === items.length - 1} />
        ))}
      </div>
    </section>
  );
}

function ItemRow({ item, last }: { item: MockItem; last: boolean }) {
  const isExpiring = item.daysLeft <= 3;
  const isExpired = item.daysLeft < 0;
  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-3",
        !last && "border-b border-border"
      )}
    >
      <div>
        <p className="text-sm font-medium">{item.name}</p>
        <p className="metric mt-0.5 text-[11px] text-text-muted">
          {item.qty}
          {item.protein && ` · 단백질 ${item.protein}g/100g`}
        </p>
      </div>
      <span
        className={cn(
          "metric text-xs",
          isExpired
            ? "text-danger"
            : isExpiring
              ? "text-warn"
              : item.daysLeft <= 14
                ? "text-text-secondary"
                : "text-text-muted"
        )}
      >
        {isExpired
          ? `${Math.abs(item.daysLeft)}일 지남`
          : item.daysLeft === 0
            ? "오늘"
            : `D-${item.daysLeft}`}
      </span>
    </div>
  );
}
