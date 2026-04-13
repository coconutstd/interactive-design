"use client";
import { motion } from "framer-motion";

export default function Button({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
    return (
        <motion.button
        className="rounded-2xl h-14 w-full font-semibold bg-violet-500"
        whileTap={{ scale: 0.90 }}
        transition={{ type: "spring", stiffness: 100, damping: 10 }}
        onClick={onClick}
        >
            {children}
        </motion.button>
    )
}