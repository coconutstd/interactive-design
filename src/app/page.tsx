"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      className="flex flex-col items-center justify-center min-h-screen p-6 gap-4"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <h1 className="text-2xl font-bold text-gray-900">mobile-ui</h1>
      <p className="text-sm text-gray-500 text-center">
        Next.js 15 + framer-motion 모바일 레이아웃
      </p>
    </motion.div>
  );
}
