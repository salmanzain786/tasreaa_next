"use client";

import { useState, useEffect } from "react";
import "./bf.css";

const BorderFill = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById("border-box");
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
          setIsVisible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="border-box" className={`border-box ${isVisible ? "animate" : ""}`}>
      Hover or Scroll
    </div>
  );
};

export default BorderFill;
