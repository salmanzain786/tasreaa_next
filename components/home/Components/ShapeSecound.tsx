"use client";

// import { motion, useScroll, useTransform } from "framer-motion";
// import { useRef } from "react";

// function ShapeSecound() {
//   const containerRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 64%", "end start"]
//   });

//   const clipPath = useTransform(
//     scrollYProgress,
//     [0, 0.2, 0.4, 1],
//     [
//       "inset(0% 100% 0% 0%)",
//       "inset(0% 0% 100% 0%)",
//       "inset(0% 0% 0% 0%)",
//       "inset(0% 0% 0% 0%)"
//     ]
//   );

//   const opacity = useTransform(scrollYProgress, [0, 0.1, 1], [0, 1, 1]);

//   return (
//     <div
//       ref={containerRef}
//       className="h-[200vh] flex items-center justify-center"
//     >
//       <motion.svg
//         width="1136"
//         height="439"
//         viewBox="0 0 1136 439"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         style={{ clipPath, opacity }}
//       >
//         <path
//           d="M0.500037 5.99758L921.5 5.99751C976.93 5.99752 1030.09 28.4912 1069.29 68.5302C1108.48 108.569 1130.5 162.874 1130.5 219.497C1130.5 276.121 1108.48 330.426 1069.29 370.465C1030.09 410.504 976.93 432.997 921.5 432.997L135 433"
//           stroke="#53C0B3"
//           strokeWidth="11"
//         />
//       </motion.svg>
//     </div>
//   );
// }

// export default ShapeSecound;
// import { motion, useScroll, useTransform, useSpring } from "framer-motion";
// import { useRef } from "react";

// function ShapeSecound() {
//   const containerRef = useRef(null);

//   const { scrollYProgress } = useScroll({
//     target: containerRef,
//     offset: ["start 64%", "end start"]
//   });

//   const smoothProgress = useSpring(scrollYProgress, {
//     stiffness: 50,
//     damping: 15
//   });

//   const clipPath = useTransform(
//     smoothProgress,
//     [0, 0.2, 0.5, 0.8, 1],
//     [
//       "inset(0% 100% 0% 0%)",
//       "inset(0% 0% 100% 0%)",
//       "inset(0% 0% 0% 0%)",
//       "inset(0% 0% 0% 0%)",
//       "inset(0% 100% 0% 100%)"
//     ]
//   );

//   const opacity = useTransform(smoothProgress, [1, 1, 1, 1], [1, 1, 1, 1]);

//   return (
//     <div
//       ref={containerRef}
//       className="h-[200vh] flex items-center justify-center"
//     >
//       <motion.svg
//         width="1136"
//         height="439"
//         viewBox="0 0 1136 439"
//         fill="none"
//         xmlns="http://www.w3.org/2000/svg"
//         style={{ clipPath, opacity }}
//       >
//         <path
//           d="M0.500037 5.99758L921.5 5.99751C976.93 5.99752 1030.09 28.4912 1069.29 68.5302C1108.48 108.569 1130.5 162.874 1130.5 219.497C1130.5 276.121 1108.48 330.426 1069.29 370.465C1030.09 410.504 976.93 432.997 921.5 432.997L135 433"
//           stroke="#53C0B3"
//           strokeWidth="11"
//         />
//       </motion.svg>
//     </div>
//   );
// }

// export default ShapeSecound;

// new

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function ShapeSecond() {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 1200);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1200);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 84%", "end 80%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 15
  });

  const clipPath = useTransform(
    smoothProgress,
    [0, 0.2, 0.5, 0.8, 1],
    [
      "inset(0% 100% 0% 0%)",
      "inset(0% 0% 100% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)",
      "inset(0% 0% 0% 0%)"
    ]
  );

  const opacity = useTransform(
    smoothProgress,
    [1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1]
  );

  return (
    <div
      ref={containerRef}
      className="h-[200vh] flex items-center justify-center"
    >
      <motion.svg
        width={isMobile ? "915" : "1136"}
        height={isMobile ? "457" : "439"}
        viewBox={isMobile ? "0 0 915 457" : "0 0 1136 439"}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ clipPath, opacity }}
      >
        {isMobile ? (
          <path
            d="M909.011 6H914.511V0.5H909.011V6ZM909.01 113L914.51 113L914.51 113L909.01 113ZM909.01 311.517L903.51 311.517L903.51 311.517L909.01 311.517ZM909.01 365.5L903.51 365.5L903.51 365.5L909.01 365.5ZM909.01 384.52L914.51 384.52L914.51 384.52L909.01 384.52ZM6.0101 0.5H0.510101V11.5H6.0101V0.5ZM6 446H0.5V457H6V446ZM903.511 6C903.511 70.9993 903.51 48.5005 903.51 113L914.51 113C914.51 48.4995 914.511 71.0007 914.511 6H903.511ZM903.51 113C903.51 197 903.511 192.377 903.511 249H914.511C914.511 192.376 914.51 197 914.51 113L903.51 113ZM903.511 249C903.511 278.263 903.51 295.174 903.51 311.517L914.51 311.517C914.51 295.174 914.511 278.263 914.511 249H903.511ZM903.51 311.517L903.51 365.5L914.51 365.5L914.51 311.517L903.51 311.517ZM903.51 365.5L903.51 384.52L914.51 384.52L914.51 365.5L903.51 365.5ZM903.51 384.519C903.51 405.746 903.51 405.187 903.51 451.5L914.51 451.5C914.51 405.188 914.51 405.746 914.51 384.52L903.51 384.519ZM909.011 0.5H6.0101V11.5H909.011V0.5ZM909 446H6V457H909V446Z"
            stroke="#53C0B3"
            strokeWidth="11"
          />
        ) : (
          <path
            d="M0.500037 5.99758L921.5 5.99751C976.93 5.99752 1030.09 28.4912 1069.29 68.5302C1108.48 108.569 1130.5 162.874 1130.5 219.497C1130.5 276.121 1108.48 330.426 1069.29 370.465C1030.09 410.504 976.93 432.997 921.5 432.997L135 433"
            stroke="#53C0B3"
            strokeWidth="11"
          />
        )}
      </motion.svg>
    </div>
  );
}

export default ShapeSecond;
