"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const CARDS = [
  { rank: 1, name: "모네의 수련", benefit: "예상 수익률 12.4%", color: ["#1a3a5c", "#2e7d9f"], emoji: "🎨" },
  { rank: 2, name: "제주 태양광 1호", benefit: "예상 수익률 9.8%", color: ["#f5a623", "#e67e22"], emoji: "☀️" },
  { rank: 3, name: "바스키아 드로잉", benefit: "예상 수익률 18.2%", color: ["#2c2c2c", "#e74c3c"], emoji: "🖼️" },
  { rank: 4, name: "전남 영광 태양광", benefit: "예상 수익률 8.5%", color: ["#27ae60", "#1e8449"], emoji: "⚡" },
  { rank: 5, name: "앤디 워홀 판화", benefit: "예상 수익률 14.7%", color: ["#8e44ad", "#6c3483"], emoji: "🖌️" },
  { rank: 6, name: "경북 구미 태양광", benefit: "예상 수익률 7.9%", color: ["#2980b9", "#1a5276"], emoji: "🌞" },
  { rank: 7, name: "쿠사마 야요이 호박", benefit: "예상 수익률 21.3%", color: ["#f39c12", "#d35400"], emoji: "🎭" },
  { rank: 8, name: "충남 태안 태양광", benefit: "예상 수익률 9.1%", color: ["#16a085", "#0e6655"], emoji: "🔆" },
  { rank: 9, name: "데미안 허스트 작품", benefit: "예상 수익률 16.5%", color: ["#2c3e50", "#34495e"], emoji: "💎" },
  { rank: 10, name: "경기 화성 태양광", benefit: "예상 수익률 8.2%", color: ["#c0392b", "#922b21"], emoji: "🌅" },
];

function RankingItem({
  card,
  isFeatured,
  onEnter,
}: {
  card: typeof CARDS[0];
  isFeatured: boolean;
  onEnter: () => void;
}) {
  return (
    <motion.div
      animate={isFeatured ? "featured" : "compact"}
      className="relative mx-4 rounded-3xl overflow-hidden cursor-pointer"
      variants={{
        compact: { height: 80, backgroundColor: "#ffffff" },
        featured: { height: 220, backgroundColor: "#f8faff" },
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      style={{ boxShadow: isFeatured ? "0 12px 40px rgba(0,0,0,0.10)" : "none" }}
      onViewportEnter={onEnter}
      viewport={{ margin: "-42% 0px -42% 0px", once: false }}
    >
      {/* compact 레이아웃 */}
      <motion.div
        className="absolute inset-0 flex items-center px-4 gap-3"
        variants={{
          compact: { opacity: 1, visibility: "visible" as const },
          featured: { opacity: 0, visibility: "hidden" as const },
        }}
        transition={{ duration: 0.18 }}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
          style={{ background: `linear-gradient(135deg, ${card.color[0]}, ${card.color[1]})` }}
        >
          {card.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-400 font-medium">{card.rank}위</p>
          <p className="text-sm font-semibold text-gray-900 truncate">{card.name}</p>
        </div>
        <span className="text-xs text-blue-500 font-medium shrink-0">{card.benefit}</span>
        <span className="text-gray-300 text-sm">›</span>
      </motion.div>

      {/* featured 레이아웃 */}
      <motion.div
        className="absolute inset-0 flex gap-4 p-5 items-center"
        variants={{
          compact: { opacity: 0, visibility: "hidden" as const },
          featured: { opacity: 1, visibility: "visible" as const },
        }}
        transition={{ duration: 0.3, delay: 0.18 }}
      >
        {/* 카드 썸네일 + shimmer */}
        <motion.div
          className="shrink-0 rounded-2xl flex items-center justify-center relative overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${card.color[0]}, ${card.color[1]})` }}
          variants={{
            compact: { width: 48, height: 48, fontSize: "1.5rem" },
            featured: { width: 120, height: 160, fontSize: "3rem" },
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {card.emoji}
          {/* shimmer 효과 */}
          {isFeatured && (
            <motion.div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%)",
              }}
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
            />
          )}
        </motion.div>

        <div className="flex flex-col gap-2 flex-1">
          <p className="text-sm font-bold text-blue-500">{card.rank}위</p>
          <p className="text-lg font-bold text-gray-900 leading-snug">{card.name}</p>
          <motion.button
            className="mt-1 px-4 py-2 bg-blue-500 text-white text-sm font-semibold rounded-xl self-start"
            whileTap={{ scale: 0.95 }}
          >
            {card.benefit}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function RankingPage() {
  const [featuredRank, setFeaturedRank] = useState(1);

  return (
    <div className="min-h-screen bg-white">
      <div className="px-6 pt-12 pb-6" style={{ minHeight: "45vh" }}>
        <p className="text-sm text-gray-400 font-medium">이번 주 인기 청약</p>
        <h1 className="text-2xl font-bold text-gray-900 mt-1">태양광·미술품 Top 10</h1>
      </div>

      <div className="flex flex-col gap-3 pb-24">
        {CARDS.map((card) => (
          <RankingItem
            key={card.rank}
            card={card}
            isFeatured={featuredRank === card.rank}
            onEnter={() => setFeaturedRank(card.rank)}
          />
        ))}
      </div>
    </div>
  );
}
