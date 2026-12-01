import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, { stiffness: 400, damping: 35, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 400, damping: 35, mass: 0.6 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setIsVisible(true);
      const target = (e.target as HTMLElement).closest("a, button, [data-cursor]");
      setIsHovering(!!target);
    };

    const leave = () => setIsVisible(false);

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  }, [x, y]);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <>
      {/* Chota Orange Dot - Exact mouse ke upar */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-[#e88b42] md:block"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: isVisible ? 1 : 0 }}
      />
      {/* Bada Green Glow Ring - Thoda piche se follow karega */}
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden rounded-full border border-[#087e70]/40 bg-[#087e70]/10 backdrop-blur- md:block"
        style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: isHovering ? 68 : 36,
          height: isHovering ? 68 : 36,
          opacity: isVisible ? 1 : 0,
          backgroundColor: isHovering ? "rgba(232,139,66,0.12)" : "rgba(8,126,112,0.10)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
    </>
  );
}