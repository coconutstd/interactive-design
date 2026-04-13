"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

interface DonutProgressProps {
  value: number; // 0 ~ 100
}

export default function DonutProgress({ value }: DonutProgressProps) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;

  // 숫자 카운팅
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${Math.round(v)}%`);

  // 도넛 채우기 (dashoffset: circumference → 0)
  const offset = useMotionValue(circumference);

  useEffect(() => {
    const c = animate(count, value, { duration: 5, ease: "linear" });
    const o = animate(offset, circumference * (1 - value / 100), { duration: 5, ease: "easeOut" });
    return () => { c.stop(); o.stop(); };
  }, [value]);

  return (
    <div className="relative flex items-center justify-center w-40 h-40">
      <svg width="160" height="160" className="absolute">
        {/* 배경 원 */}
        <circle
          cx="80" cy="80" r={radius}
          fill="none" stroke="#F2F4F6" strokeWidth="12"
        />
        {/* 진행 원 */}
        <motion.circle
          cx="80" cy="80" r={radius}
          fill="none" stroke="#0064FF" strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: offset }}
          transform="rotate(-90, 80, 80)"
        />
      </svg>

      {/* 가운데 퍼센티지 숫자 */}
      <motion.span className="text-2xl font-bold text-gray-900">
        {rounded}
      </motion.span>
    </div>
  );
}
