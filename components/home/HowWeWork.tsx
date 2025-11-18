"use client";

import { motion } from "framer-motion";
import BorderAnimation from "./Components/BorderScroll1";
import { useEffect, useState } from "react";
import ShapeFirst from "./Components/ShapeFirst";
import ShapeSecond from "./Components/ShapeSecound";
import ShapeThree from "./Components/ShapeThree";
import ScrollFillAnimation from "./DrawSvg";

const HowWeWork = () => {
  const fadeUpVariant = {
    hidden: { opacity: 0, y: 200 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < 1400);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1400);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile ? (
        <BorderAnimation />
      ) : (
        <div className="container">
          <div className="how-we-work">
            <h2 className="work-title">How We Work</h2>
            <div className="bg-howWork">
              {/* Step - 1 */}
              <div className="step step-1">
                <div className="animation-wrapper-1">
                  <ShapeFirst />
                </div>
                <motion.div
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="shape-con">
                    <div className="circle">
                      <h2>1</h2>
                      <h3>Consultation</h3>
                    </div>
                    <ul>
                      <li>
                        <strong>Personalized Guidance: </strong> Our experts offer a free consultation to fully understand your business and recommend the optimal commercial activities and license types available in the UAE.
                      </li>
                      <li>
                        <strong>Tailored Solutions:</strong> Based on your consultation, we help you select the best-fit options that perfectly align with your long-term vision and operational requirements.
                      </li>
                    </ul>
                  </div>
                </motion.div>
              </div>

              <div className="step step-2">
                <div className="animation-wrapper-2">
                  <ShapeSecond />
                </div>
                <motion.div
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="shape-con-2">
                    <ul>
                      <li>
                        <strong>Document Collection:</strong> We assist you in gathering all necessary documents, maek sure everything is correct and in order for a smooth, swift application process.

                      </li>
                      <li>
                        <strong>Application Form Completion:</strong> Our professionals accurately complete and review your entire application form, working to avoid costly delays and secure rapid approval.

                      </li>
                    </ul>
                    <div className="circle ">
                      <h2>2</h2>
                      <h3>Application Preparation</h3>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Step 3 */}
              <div className="step step-3">
                <div className="animation-wrapper-3">
                  <ShapeThree />
                </div>
                <motion.div
                  variants={fadeUpVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <div className="shape-con-3">
                    <div className="circle">
                      <h2>3</h2>
                      <h3>Submission</h3>
                    </div>
                    <ul>
                      <li>
                        <strong>Efficient Processing:</strong> Once your application package is finalized and ready, we swiftly submit it to the relevant government authorities on your behalf.

                      </li>
                      <li>
                        <strong>Real-Time Tracking:</strong> You'll receive real-time updates on your application status throughout the entire process, ensuring you're always fully informed.

                      </li>
                    </ul>
                  </div>
                </motion.div>
              </div>

              {/* Step 4 */}
              <div className="step step-4">
                <div className="stabBg">
                  <motion.div
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    <div className="step4">
                      <ul>
                        <li>
                          <strong>Quick Turnaround:</strong> After official approval, we ensure the rapid delivery of your new Abu Dhabi Economic License directly to you.

                        </li>
                        <li>
                          <strong>Post-License Support:</strong> Our relationship doesn't end here. We provide ongoing assistance with compliance, regulatory requirements, and any additional services you may need as you begin operations.

                        </li>
                      </ul>
                      <div className="circle">
                        <h2>4</h2>
                        <h3>License Issuance & Handover</h3>
                      </div>
                    </div>
                  </motion.div>
                  <div className="animation-wrapper">
                    <ScrollFillAnimation />
                  </div>
                </div>
              </div>

              {/* Step 5 */}
              <motion.div
                variants={fadeUpVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="step step-5 pt-0">
                  <h2 className="work-title">Start Your Business</h2>
                  <ul>
                    <li>
                      <strong>Launch with Confidence:</strong> With your license and approvals secured, you're ready to begin operating legally and dedicate your focus entirely to growing your business.

                    </li>
                    <li>
                      <strong>Continuous Support:</strong> Our expert team remains readily available to answer any questions, provide guidance, or offer further assistance, serving as your long-term partner on your entrepreneurial journey.

                    </li>
                  </ul>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HowWeWork;
