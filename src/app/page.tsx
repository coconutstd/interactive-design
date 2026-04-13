"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Button from "@/components/ui/Button";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import BottomSheet from "@/components/ui/BottomSheet";
import DonutProgress from "@/components/ui/DonutProgress";

const PAGES = [
  { href: "/detail",   label: "상세보기" },
  { href: "/complete", label: "청약 완료" },
  { href: "/ranking",  label: "랭킹" },
  { href: "/pinpad",   label: "핀패드" },
  { href: "/ocr",      label: "OCR 신분증" },
];

export default function Home() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <motion.div
      className="flex flex-col min-h-screen px-5 pt-12 pb-10 gap-8"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      {/* 헤더 */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">인터랙션 랩</h1>
        <p className="text-sm text-gray-400 mt-1">토스 스타일 연습 프로젝트</p>
      </div>

      {/* 페이지 링크 그리드 */}
      <section>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Pages</p>
        <div className="grid grid-cols-2 gap-2">
          {PAGES.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center justify-between px-4 py-3 bg-gray-50 rounded-2xl text-sm font-semibold text-gray-800 hover:bg-gray-100 transition-colors"
            >
              {label}
              <span className="text-gray-300">›</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 컴포넌트 데모 */}
      <section className="flex flex-col gap-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest">Components</p>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">AnimatedNumber</span>
          <AnimatedNumber value={1000} />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">DonutProgress</span>
          <DonutProgress value={75} />
        </div>

        <Button onClick={() => setSheetOpen(true)}>바텀시트 열기</Button>
      </section>

      <BottomSheet isOpen={sheetOpen} onClose={() => setSheetOpen(false)}>
        <h2 className="text-lg font-bold mb-4">바텀 시트</h2>
      </BottomSheet>
    </motion.div>
  );
}
