"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MAX_DIGITS = 7;
const PREFIX = "920913";

// 키패드 숫자 랜덤 배치 (보안)
function shuffleKeys() {
  const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
  for (let i = nums.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [nums[i], nums[j]] = [nums[j], nums[i]];
  }
  // 3x4 그리드: 숫자 10개 + 빈칸 + 백스페이스
  return [...nums.slice(0, 9), null, nums[9], "back"];
}

// 한 자리 슬롯
function DigitSlot({
  digit,
  isFlashing,
  isActive,
  isEmpty,
}: {
  digit: string | null;
  isFlashing: boolean;
  isActive: boolean;
  isEmpty: boolean;
}) {
  return (
    <div className="relative w-8 h-10 flex items-center justify-center">
      {isEmpty ? (
        // 빈 슬롯 — 점
        <div
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: isActive ? "#0064FF" : "#d1d5db" }}
        />
      ) : (
        <AnimatePresence mode="wait">
          {isFlashing ? (
            // 숫자 잠깐 보임
            <motion.span
              key="digit"
              className="text-2xl font-bold text-gray-900"
              initial={{ opacity: 0, scale: 0.5, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.15, ease: "easeOut" }}
            >
              {digit}
            </motion.span>
          ) : (
            // 마스킹
            <motion.span
              key="mask"
              className="text-xl font-bold"
              style={{ color: isActive ? "#0064FF" : "#374151" }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.15 }}
            >
              *
            </motion.span>
          )}
        </AnimatePresence>
      )}

      {/* 현재 입력 위치 파란 점 */}
      {isActive && !isEmpty && (
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-blue-500"
          layoutId="cursor"
        />
      )}
    </div>
  );
}

// 키패드 버튼
function KeyButton({
  value,
  onPress,
}: {
  value: number | "back" | null;
  onPress: (v: number | "back") => void;
}) {
  if (value === null) return <div />;

  return (
    <motion.button
      className="flex items-center justify-center h-14 rounded-2xl select-none"
      style={{ backgroundColor: value === "back" ? "transparent" : "transparent" }}
      whileTap={{ scale: 0.88, backgroundColor: "#f3f4f6" }}
      transition={{ type: "spring", stiffness: 500, damping: 30 }}
      onPointerDown={() => onPress(value)}
    >
      {value === "back" ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 3H7C6.31 3 5.77 3.35 5.41 3.88L0 12l5.41 8.11C5.77 20.64 6.31 21 7 21h15a2 2 0 002-2V5a2 2 0 00-2-2zm-3 12.59L17.59 17 14 13.41 10.41 17 9 15.59 12.59 12 9 8.41 10.41 7 14 10.59 17.59 7 19 8.41 15.41 12 19 15.59z"
            fill="#374151"
          />
        </svg>
      ) : (
        <span className="text-xl font-medium text-gray-800">{value}</span>
      )}
    </motion.button>
  );
}

export default function PinpadPage() {
  const [digits, setDigits] = useState<string[]>([]);
  const [flashingIndex, setFlashingIndex] = useState<number | null>(null);
  const keys = useMemo(() => shuffleKeys(), []);

  const handlePress = (value: number | "back") => {
    if (value === "back") {
      setDigits((prev) => prev.slice(0, -1));
      setFlashingIndex(null);
      return;
    }
    if (digits.length >= MAX_DIGITS) return;

    const newIndex = digits.length;
    setDigits((prev) => [...prev, String(value)]);
    setFlashingIndex(newIndex);

    // 400ms 후 마스킹
    setTimeout(() => setFlashingIndex(null), 400);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* 상단 배경 영역 */}
      <div className="flex-1 px-6 pt-12">
        <button className="text-gray-600 mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18l-6-6 6-6" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* 바텀시트 패널 */}
      <motion.div
        className="bg-white rounded-t-3xl px-6 pt-8 pb-4"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* 타이틀 */}
        <h2 className="text-xl font-bold text-gray-900 leading-snug mb-6">
          정보 하나만 입력하면<br />바로 찾을 수 있어요
        </h2>

        {/* 입력 표시 */}
        <div className="mb-2">
          <p className="text-xs text-gray-400 mb-2">주민등록번호</p>
          <div className="flex items-center gap-1">
            {/* 앞자리 고정 */}
            <span className="text-2xl font-bold text-gray-900 tracking-wider">{PREFIX}</span>
            <span className="text-2xl font-bold text-gray-400 mx-1">-</span>

            {/* 뒷자리 슬롯 7개 */}
            <div className="flex items-center gap-1">
              {/* 첫번째 자리: 자물쇠 아이콘 */}
              <div className="w-8 h-10 flex items-center justify-center">
                {digits.length === 0 ? (
                  <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="11" width="18" height="11" rx="2" fill="white" />
                      <path d="M7 11V7a5 5 0 0110 0v4" stroke="white" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                ) : (
                  <DigitSlot
                    digit={digits[0]}
                    isFlashing={flashingIndex === 0}
                    isActive={digits.length === 1}
                    isEmpty={false}
                  />
                )}
              </div>

              {Array.from({ length: MAX_DIGITS - 1 }).map((_, i) => {
                const slotIndex = i + 1;
                const hasDigit = slotIndex < digits.length;
                const isActive = slotIndex === digits.length;
                return (
                  <DigitSlot
                    key={slotIndex}
                    digit={hasDigit ? digits[slotIndex] : null}
                    isFlashing={flashingIndex === slotIndex}
                    isActive={isActive}
                    isEmpty={!hasDigit}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* 보안 메시지 */}
        <div className="flex items-center gap-1 mb-8">
          <span className="text-blue-500 text-sm">🔒</span>
          <span className="text-xs text-blue-500 font-medium">안전하게 보호되고 있어요</span>
        </div>

        {/* 키패드 */}
        <div className="grid grid-cols-3 gap-1">
          {keys.map((key, i) => (
            <KeyButton key={i} value={key} onPress={handlePress} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
