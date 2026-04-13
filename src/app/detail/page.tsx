"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation"

export default function DetailPage() {

    const router = useRouter();

    return (
        <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{ type:"spring", stiffness: 300, damping: 30 }}
        >
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-2xl font-bold">Detail Page</h1>
                <button onClick={() => router.back()}>
                뒤로가기
            </button>
            </div>
            
        </motion.div>
    )
}