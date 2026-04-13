"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const COLORS = ["#0064FF", "#FF6B35", "#FFD600", "#00C48C", "#FF3B5C", "#A855F7", "#EC4899"];

// 나선 경로 keyframe 생성 — 회전하면서 바깥으로
function buildPath(startAngle: number, distance: number, spin: number, steps = 14) {
  return Array.from({ length: steps }, (_, i) => {
    const t = i / (steps - 1);
    const r = t * distance;
    const a = startAngle + t * spin; // 이동하면서 각도가 회전
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, angleDeg: a * (180 / Math.PI) };
  });
}

// 꼬리를 가진 혜성 파티클
function Comet({
  spiralAngle,
  distance,
  delay,
  color,
  tailLength,
  thickness,
  spin,
}: {
  spiralAngle: number;
  distance: number;
  delay: number;
  color: string;
  tailLength: number;
  thickness: number;
  spin: number;
}) {
  const path = buildPath(spiralAngle, distance, spin);
  const xFrames = path.map((p) => p.x);
  const yFrames = path.map((p) => p.y);
  const rotateFrames = path.map((p) => p.angleDeg);
  const opacityFrames = path.map((_, i) => (i < path.length - 2 ? 1 : 0));

  return (
    <motion.div
      className="absolute"
      style={{ top: "50%", left: "50%" }}
      animate={{ x: xFrames, y: yFrames, opacity: opacityFrames }}
      transition={{ duration: 1.4, ease: [0.15, 0, 0.55, 1], delay, times: path.map((_, i) => i / (path.length - 1)) }}
    >
      <motion.div
        animate={{ rotate: rotateFrames }}
        transition={{ duration: 1.4, ease: [0.15, 0, 0.55, 1], delay, times: path.map((_, i) => i / (path.length - 1)) }}
        style={{
          width: tailLength,
          height: thickness,
          background: `linear-gradient(90deg, transparent 0%, ${color}55 35%, ${color} 100%)`,
          borderRadius: thickness,
          marginLeft: -tailLength,
          marginTop: -thickness / 2,
          transformOrigin: "100% 50%",
          filter: `drop-shadow(0 0 ${thickness / 2}px ${color})`,
        }}
      />
    </motion.div>
  );
}

function generateComets() {
  const arms = 4; // 나선 팔 수
  const perArm = 7; // 팔 당 혜성 수
  const comets = [];

  for (let arm = 0; arm < arms; arm++) {
    for (let i = 0; i < perArm; i++) {
      const t = i / perArm; // 0 ~ 1
      const baseAngle = (arm / arms) * Math.PI * 2;
      // 나선형: 팔 안쪽에서 바깥으로 갈수록 각도가 회전
      const spiralAngle = baseAngle + t * Math.PI * 0.9;
      const distance = 100 + t * 280; // 안쪽 ~ 화면 밖

      comets.push({
        spiralAngle,
        distance,
        delay: t * 0.12 + arm * 0.04,
        color: COLORS[(arm * perArm + i) % COLORS.length],
        tailLength: 30 + t * 40,
        thickness: 6 + (1 - t) * 10,
        spin: Math.PI * 0.55, // 이동하면서 ~100도 회전
      });
    }
  }
  return comets;
}

const rouletteMessages = ["신청 접수 중...", "서류 확인 중...", "청약 처리 중...", "청약이 성공적으로\n완료되었습니다."];

export default function CompletePage() {
  const router = useRouter();
  const [comets] = useState(generateComets);
  const [msgIndex, setMsgIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (msgIndex < rouletteMessages.length - 1) {
      const timer = setTimeout(() => setMsgIndex((i) => i + 1), 380);
      return () => clearTimeout(timer);
    } else {
      setDone(true);
    }
  }, [msgIndex]);

  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden">
      <div className="flex-1 flex flex-col items-center justify-center gap-10 px-6">

        {/* 썸네일 + 혜성 파티클 */}
        <div className="relative flex items-center justify-center">
          {comets.map((c, i) => (
            <Comet key={i} {...c} />
          ))}

          {/* 썸네일 — 오른쪽 위에서 대각선으로 기울인 채 날아와 착지 */}
          <div style={{ perspective: "450px" }} className="relative z-10">
            <motion.div
              className="w-36 h-36 rounded-3xl overflow-hidden"
              initial={{ x: 90, y: -80, rotateX: 55, rotateY: 20, rotate: -10, scale: 0.75, opacity: 0 }}
              animate={{
                x:       [90,   0,   -4,  0],
                y:       [-80,  0,    3,  0],
                rotateX: [55,   0,    0,  0],
                rotateY: [20,   0,    0,  0],
                rotate:  [-10,  2,   -1,  0],
                scale:   [0.75, 1.05, 0.97, 1],
                opacity: [0,    1,    1,   1],
              }}
              transition={{ duration: 0.85, times: [0, 0.62, 0.8, 1], ease: "easeOut" }}
              style={{
                boxShadow: "0 28px 60px rgba(0,100,255,0.28), 0 8px 24px rgba(0,0,0,0.15)",
              }}
            >
              <div className="w-full h-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-5xl">🏠</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* 룰렛 텍스트 */}
        <div className="h-16 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              className="text-xl font-bold text-gray-900 text-center whitespace-pre-line"
              initial={{ y: 32, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -32, opacity: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
            >
              {rouletteMessages[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

      </div>

      {/* 하단 버튼 */}
      <motion.div
        className="px-6 pb-10 flex flex-col gap-3"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: done ? 1 : 0, y: done ? 0 : 16 }}
        transition={{ duration: 0.4 }}
      >
        <motion.button
          className="w-full h-14 bg-[#0064FF] text-white font-semibold rounded-2xl"
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => router.push("/")}
        >
          완료하기
        </motion.button>
        <motion.button
          className="w-full h-14 bg-gray-100 text-gray-600 font-semibold rounded-2xl"
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          onClick={() => router.back()}
        >
          닫기
        </motion.button>
      </motion.div>
    </div>
  );
}
