"use client";

import Lenis from "lenis";
import { useEffect } from "react";

const SmoothScroll = ({ children }: any) => {
  useEffect(() => {
    const lenis = new Lenis({
      wrapper: window
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy(); // Cleanup on unmount
    };
  }, []);

  return <div id="lenis">{children}</div>;
};

export default SmoothScroll;
