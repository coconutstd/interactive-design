import { useMotionValue, useTransform, animate, motion } from "framer-motion";
import { useEffect } from "react";

export default function AnimatedNumber({ value } : {value: number}) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest).toLocaleString());

    useEffect(() => {
        const controls = animate(count, value, { duration: 1, ease: "easeOut" });
        return () => controls.stop();
    }, [value, count]);

    return <motion.span className="text-2xl font-bold">{rounded}</motion.span>;
}