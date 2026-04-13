# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # 개발 서버 시작 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버 시작
npm run lint     # ESLint 실행
```

## Architecture

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · framer-motion v12

### Mobile Container Pattern

모든 페이지는 `src/components/MobileContainer.tsx`로 감싸진다. 이 컴포넌트가 바깥 배경(`bg-gray-100`)과 내부 모바일 영역(`max-w-[430px]`, `bg-white`)을 분리한다. `src/app/layout.tsx`의 `RootLayout`에서 전역으로 적용된다.

새 페이지를 추가할 때 별도 컨테이너 처리가 필요 없다 — `MobileContainer`가 자동으로 적용된다.

### Animation

framer-motion을 사용한다. 클라이언트 컴포넌트에서만 동작하므로 `"use client"` 지시어가 필요하다.

**3D 효과**: perspective는 반드시 부모 div에 `style={{ perspective: "Npx" }}` 로 설정해야 한다. SVG 요소의 rotate는 CSS 방식이 아닌 SVG 속성 `transform="rotate(-90, cx, cy)"` 를 사용한다.

**layoutId**: 같은 `layoutId`를 가진 요소 간 위치/크기 변화를 자동으로 애니메이션한다. 카드 → 폼 전환 같은 모핑 효과에 사용한다.

### Styling

Tailwind CSS v4 (`@import "tailwindcss"` 방식). 다크 모드나 CSS 변수 테마는 현재 미사용.

---

## 프로젝트 목적

이 프로젝트는 **토스 스타일 모바일 인터랙션 패턴을 직접 코딩하며 연습**하기 위한 샘플 프로젝트다.
사용자가 직접 구현하는 방식으로 진행하므로, Claude는 코드를 대신 작성하지 말고 **힌트와 설명 위주로 가이드**한다.
단, 사용자가 명시적으로 "구현해줘"라고 요청할 경우에만 직접 작성한다.

---

## 구현된 컴포넌트

### UI 컴포넌트 (`src/components/ui/`)

| 파일 | 설명 | 핵심 기술 |
|------|------|-----------|
| `Button.tsx` | 탭 시 눌리는 버튼 | `whileTap`, `spring` |
| `AnimatedNumber.tsx` | 숫자 카운팅 애니메이션 | `useMotionValue`, `useTransform`, `animate()` |
| `BottomSheet.tsx` | 드래그로 닫히는 바텀시트 | `drag="y"`, `dragConstraints`, `AnimatePresence` |
| `Skeleton.tsx` | shimmer 로딩 카드 | `animate-pulse` |
| `DonutProgress.tsx` | 도넛 진행 표시기 | `useMotionValue`, SVG `strokeDashoffset` |

### 페이지 (`src/app/`)

| 경로 | 설명 | 핵심 기술 |
|------|------|-----------|
| `/` | 인터랙션 랩 홈 | 컴포넌트 데모 모음 |
| `/detail` | 상세 페이지 | 페이지 슬라이드 전환 |
| `/complete` | 청약 완료 | 나선형 혜성 파티클, 3D 카드 등장, 룰렛 텍스트 |
| `/ranking` | 랭킹 목록 | 스크롤 기반 featured 확장, shimmer |
| `/pinpad` | 보안 핀패드 | 랜덤 키패드, 마스킹 애니메이션 |
| `/ocr` | OCR 신분증 인식 | 다단계 플로우, `layoutId` 카드→폼 모핑, 3D 제출 |

---

## 배운 핵심 패턴

### 버튼 탭 효과
```tsx
<motion.button whileTap={{ scale: 0.96 }}
  transition={{ type: "spring", stiffness: 400, damping: 25 }}>
```

### 숫자 카운팅
```tsx
const count = useMotionValue(0);
const rounded = useTransform(count, v => Math.round(v).toLocaleString());
animate(count, targetValue, { duration: 1.2, ease: "easeOut" });
```

### 스크롤 기반 강조 (한 번에 하나만)
```tsx
// 부모: const [featured, setFeatured] = useState(1);
// 각 항목:
<motion.div onViewportEnter={() => setFeatured(id)}
  viewport={{ margin: "-42% 0px -42% 0px", once: false }}>
```

### layoutId 카드→폼 모핑
```tsx
// 카드와 폼이 같은 layoutId를 공유 → 자동으로 위치/크기 애니메이션
<motion.div layoutId="card-container" layout>
  // 내부 필드도 layoutId="field-name" 공유
</motion.div>
```

### 3D 원근 효과
```tsx
// 부모에 perspective, 자식에 rotateX/Y
<div style={{ perspective: "450px" }}>
  <motion.div initial={{ rotateX: 55, rotateY: 20 }} animate={{ rotateX: 0, rotateY: 0 }}>
```
