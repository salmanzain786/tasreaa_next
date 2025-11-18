"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import ScrollFillAnimation from "../DrawSvg";
import { useRef } from "react";
import "./style.css";

function BorderScroll1() {
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 200 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.1 }
    }
  };

  const targetRef1 = useRef(null);
  const targetRef2 = useRef(null);
  const targetRef3 = useRef(null);
  const targetRef4 = useRef(null);

  const { scrollYProgress: scrollProgress1 } = useScroll({
    target: targetRef1,
    offset: ["start center", "center center"]
  });

  const { scrollYProgress: scrollProgress2 } = useScroll({
    target: targetRef2,
    offset: ["start center", "center center"]
  });

  const { scrollYProgress: scrollProgress3 } = useScroll({
    target: targetRef3,
    offset: ["start center", "center center"]
  });

  const { scrollYProgress: scrollProgress4 } = useScroll({
    target: targetRef4,
    offset: ["start center", "center center"]
  });

  // Step 1: Left Border (Top to Bottom)
  const borderHeight = useTransform(scrollProgress1, [0, 1], ["0%", "100%"]);

  // Step 3: Top Border (Right to Left)
  const borderWidth2 = useTransform(scrollProgress2, [0, 0.7], ["0%", "100%"]); // top side-  left to right
  const rightBorderHeight2 = useTransform(
    scrollProgress2,
    [0.7, 1],
    ["0%", "100%"]
  ); // right side - top to bottom

  // Step 3: Top Border (Right to Left)
  const topBorderWidth = useTransform(
    scrollProgress3,
    [0, 0.7],
    ["0%", "100%"]
  );

  const leftBorderHeight = useTransform(
    scrollProgress3,
    [0.7, 1],
    ["0%", "100%"]
  );

  // Step 4: Top Border (Right to Left)
  const borderWidth4 = useTransform(scrollProgress4, [0, 0.7], ["0%", "100%"]);
  const rightBorderHeight4 = useTransform(
    scrollProgress4,
    [0.7, 1],
    ["0%", "100%"]
  );

  return (
    <div className="container">
      <div className="how-we-work">
        <h2 className="work-title">How We Work</h2>
        <div className="bg-howWork">
          {/* Step 1 */}
          <div className="step step-1" ref={targetRef1}>
            <motion.div
              className="scroll-border"
              style={{ height: borderHeight }}
            />
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              custom={0.2}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="shape-con">
                <div className="circle">
                  <h2>1</h2>
                  <h3>Consultation</h3>
                </div>
                <ul>
                  <li>
                    <strong>Personalized Guidance:</strong> Our team of experts
                    will provide a free consultation to understand your business
                    needs and guide you through the available commercial
                    activities.
                  </li>
                  <li>
                    <strong>Tailored Solutions:</strong> We'll help you choose
                    the best options that align with your goals and vision.
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Step 2 - Left to Right & Top to Bottom */}
          <div className="step step-2" ref={targetRef2}>
            {/* Left to Right Animation */}
            <motion.div
              className="scroll-border-horizontal"
              style={{ width: borderWidth2 }}
            />

            {/* Right Side Top to Bottom Animation */}
            <motion.div
              className="scroll-border-vertical right-side"
              style={{ height: rightBorderHeight2 }}
            />

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              custom={0.5}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="shape-con-2">
                <ul>
                  <li>
                    <strong>Document Collection:</strong> We assist you in
                    gathering all necessary documents, ensuring everything is in
                    order for a smooth application process.
                  </li>
                  <li>
                    <strong>Application Form Completion:</strong> Our
                    professionals will help you fill out the application form
                    accurately to avoid any delays.
                  </li>
                </ul>
                <div className="circle custom_circle">
                  <h2>2</h2>
                  <h3>Application Preparation</h3>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Step 3 - Right to Left & Top to Bottom */}
          <div className="step step-3" ref={targetRef3}>
            <motion.div
              className="border-top1"
              style={{ width: topBorderWidth }}
            />
            <motion.div
              className="border-left"
              style={{ height: leftBorderHeight }}
            />

            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              custom={0.8}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="shape-con-3">
                <div className="circle">
                  <h2>3</h2>
                  <h3>Submission</h3>
                </div>
                <ul>
                  <li>
                    <strong>Efficient Processing:</strong> Once your application
                    is ready, we will submit it on your behalf to the relevant
                    authorities.
                  </li>
                  <li>
                    <strong>Tracking Updates:</strong> You'll receive real-time
                    updates on your application status, so you're always
                    informed.
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Step 4 - Left to Right & Top to Bottom */}
          <div className="step step-4" ref={targetRef4}>
            <motion.div
              className="scroll-border-horizontal"
              style={{ width: borderWidth4 }}
            />
            <motion.div
              className="scroll-border-vertical right-side"
              style={{ height: rightBorderHeight4 }}
            />
            <motion.div
              variants={fadeUpVariant}
              initial="hidden"
              whileInView="visible"
              custom={1}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="step4">
                <ul>
                  <li>
                    <strong>Quick Turnaround:</strong> After approval, we'll
                    deliver your Abu Dhabi Economic License directly to you.
                  </li>
                  <li>
                    <strong>Post-License Support:</strong> Our support doesn't
                    end here! We offer ongoing assistance with compliance and
                    any additional services you may need.
                  </li>
                </ul>
                <div className="circle custom_circle">
                  <h2>4</h2>
                  <h3>License Issuance</h3>
                </div>
              </div>
            </motion.div>
            <div className="animation-wrapper">
              <ScrollFillAnimation />
            </div>
          </div>
        </div>

        {/* Final Step */}
        <motion.div
          variants={fadeUpVariant}
          initial="hidden"
          whileInView="visible"
          custom={1.2}
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="step step-5 pt-0" style={{ minHeight: "auto" }}>
            <h2 className="work-title">Start Your Business</h2>
            <ul>
              <li>
                <strong>Launch with Confidence:</strong> With your license in
                hand, you can start operating legally and focus on growing your
                business. authorities.
              </li>
              <li>
                <strong>Continuous Support:</strong> Our team remains available
                for any questions or further assistance as you embark on your
                entrepreneurial journey.
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default BorderScroll1;
