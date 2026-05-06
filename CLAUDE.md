# Plates

린매스업 식단 + 운동 트래커. PWA. 모바일 퍼스트.

## 스택

- Next.js 16 (App Router) + TypeScript
- Tailwind v4 (디자인 토큰은 globals.css `@theme`)
- Zustand + persist (현재 localStorage, v1에서 Supabase로 마이그레이션)
- shadcn/ui는 v1에서 도입 (현재 모듈은 자체 구현)
- lucide-react 아이콘
- date-fns

## 디자인 컨벤션

- 다크 테마 고정 (v0). 라이트 모드는 v1+에서.
- 액센트: 운동=라임 (`accent-lift`, #C7FB47), 음식=앰버 (`accent-food`, #F4A261)
- 타이포: 본문 Geist + Pretendard, 숫자 JetBrains Mono (`.metric` 또는 `.num` 클래스)
- 메트릭/PR/중량 등 숫자는 반드시 mono 폰트
- 라운드: 4/6/10px (sharp 지향)
- 헤더 라벨: `text-[11px] uppercase tracking-[0.18em] text-text-muted`
- 카드: `border border-border bg-surface rounded-md` 기본

## 구조

```
src/
├── app/                    # 라우트
│   ├── page.tsx            # 오늘 (대시보드)
│   ├── workout/            # 운동
│   │   ├── page.tsx        # 운동 홈
│   │   ├── log/            # 세션 로거 (핵심)
│   │   ├── routines/
│   │   └── history/        # PR + 세션 기록
│   ├── meals/              # 식단 (UI 셸, 목데이터)
│   ├── pantry/             # 재료 (UI 셸, 목데이터)
│   └── prices/             # 가격 (UI 셸, 목데이터)
├── components/
│   ├── nav/bottom-nav.tsx  # 모바일 하단 탭
│   └── workout/            # 운동 전용 컴포넌트
├── stores/
│   └── workout.ts          # 운동 상태 + persist
├── lib/
│   ├── seed.ts             # 준현 시드 데이터 (실제 루틴/PR)
│   └── utils.ts
└── types/
    └── workout.ts
```

## 현재 동작 상태

| 기능 | 상태 |
|------|------|
| 운동 분할 사이클 (가/등이/어/하A/하B) | ✅ 동작 |
| 세션 시작 / 세트 로그 / 종료 | ✅ 동작 |
| PR 자동 갱신 | ✅ 동작 |
| 루틴 보기 | ✅ 동작 |
| 루틴 인라인 편집 | ❌ v1 |
| 식단/재료/가격 페이지 | UI 셸만 (목데이터) |
| Supabase 연동 | ❌ v1 |
| 영수증 OCR | ❌ v1 |
| 전단 크롤러 | ❌ v1+ |

## 다음 작업 (우선순위)

1. Supabase 프로젝트 연결 + 스키마 마이그레이션 (`/specs/db-schema.md` 작성 후)
2. 운동 데이터 Supabase로 마이그레이션
3. 식단 — 식사 추가 + 단백질 누적 동작
4. 재료 인벤토리 CRUD
5. 영수증 OCR (Claude API + Vision) 엣지 함수
6. 전단 파싱 cron (이마트/롯데마트)

## 코드 컨벤션

- 클라이언트 컴포넌트는 파일 상단 `"use client"`
- 데이터 fetch는 가능한 RSC로, 인터랙션은 클라이언트 분리
- 한국어 텍스트는 그대로 유지 (Pretendard 자동 적용)
- 숫자 표시는 `.metric` 클래스 + JetBrains Mono
