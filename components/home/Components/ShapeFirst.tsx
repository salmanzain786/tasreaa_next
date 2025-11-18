"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";

function ShapeFirst() {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 45,
    damping: 25
  });

  const clampedProgress = useTransform(smoothProgress, (latest) =>
    Math.max(latest, smoothProgress.getPrevious() || 0)
  );

  const clipPathHorizontal = useTransform(
    clampedProgress,
    [0, 0.1],
    ["inset(0% 0% 0% 100%)", "inset(0% 0% 0% 0%)"]
  );

  const clipPathVertical = useTransform(
    clampedProgress,
    [0, 0.1],
    ["inset(0% 0% 100% 0%)", "inset(0% 0% 0% 0%)"]
  );

  return (
    <div
      ref={containerRef}
      className="h-[200vh] flex items-center justify-center"
    >
      <motion.svg
        width="800"
        height="439"
        viewBox="0 0 800 439"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          clipPath:
            clampedProgress.get() < 0.4 ? clipPathHorizontal : clipPathVertical
        }}
      >
        {/* Original top line */}
        <path
          d="M67.2147 68.5327L71.145 72.3801L67.2147 68.5327ZM6 219.5H0.5H6ZM767 11.5C770.038 11.5 772.5 9.03757 772.5 6C772.5 2.96243 770.038 0.5 767 0.5V11.5ZM215 0.5C158.073 0.5 103.501 23.6022 63.2844 64.6852L71.145 72.3801C109.318 33.3851 161.067 11.5 215 11.5V0.5ZM63.2844 64.6852C23.0712 105.764 0.500005 161.455 0.5 219.5H11.5C11.5 164.298 32.968 111.379 71.145 72.3801L63.2844 64.6852ZM0.5 219.5C0.499995 277.545 23.0712 333.236 63.2844 374.315L71.145 366.62C32.9679 327.621 11.5 274.702 11.5 219.5H0.5ZM63.2844 374.315C103.501 415.398 158.073 438.5 215 438.5V427.5C161.067 427.5 109.318 405.615 71.145 366.62L63.2844 374.315ZM215 11.5H767V0.5H215V11.5Z"
          fill="#53C0B3"
        />
        {/* Extended bottom line - aligned with the curved path */}
        <path
          d="M215 433H795"
          stroke="#53C0B3"
          strokeWidth="10"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}

export default ShapeFirst;