"use client";

import { useState } from "react";
import { motion } from "framer-motion";
const img1 = "/images/get-every2.png";
const img2 = "/images/get-every1.png";
const img3 = "/images/get-every3.png";
const img4 = "/images/Get-Every.png";

const images = [
  { src: img1, width: 90 },
  { src: img2, width: 280 },
  { src: img3, width: 360 },
  { src: img4, width: 868 },
];

const expandedWidth = 868; // Width when hovered

const GetEveryThing = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="container get-every-things-main container-custom">
      {/* Heading Section */}
      <div className="heading-every-things">
        <h2 className="heading-title">Complete Business Solutions, All in One Place </h2>
        <p className="heading-subtitle">
          Tasreea offers a comprehensive suite of expert and tailored services to support every phase of your business launch and growth.
        </p>
      </div>
      {/* Image Gallery */}
      <div className="gallery-container">
        {images.map((img, index) => (
          <motion.div
            key={index}
            className="gallery-item"
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            animate={{
              width: hoveredIndex === index ? expandedWidth : img.width,
            }}
            transition={{ duration: 0.1 }}
          >
            <img src={img.src} alt={`Gallery ${index}`} />
            {hoveredIndex === index && (
              <motion.div
                className="image-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
              ></motion.div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GetEveryThing;
