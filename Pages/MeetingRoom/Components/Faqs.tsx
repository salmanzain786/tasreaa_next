"use client";

import { useRef, useState } from "react";

type QAItem = {
    question: string;
    answer: string;
};

type FAQProps = {
    faqItems: QAItem[];
};

const FAQ = ({ faqItems }: FAQProps) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggleAccordion = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="faq-section py-3 ">
            <div className="container py-5 border-top text-lg-start">
                <div className="row g-4">
                    <div className="col-lg-4 col-12">
                        <div className="pe-lg-4">
                            <h2 className="display-6 fw-bold text-dark mb-3 col-lg-8">
                                Answers to your meeting room questions
                            </h2>
                            <p className="text-muted mb-4">
                                Our team is ready to answer your questions.
                            </p>
                            <button className="btn btn-success px-5 py-4 lh-1 fw-semibold">
                                ENQUIRE NOW
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-8 col-12">
                        <div className="accordion accordion-flush" id="Accordion">
                            {faqItems.map((item, index) => {
                                const isActive = activeIndex === index;

                                return (
                                    <div className="accordion-item border-0 border-bottom" key={index}>
                                        <h3 className="accordion-header">
                                            <button
                                                className={`accordion-button bg-transparent fs-5 text-body-secondary border-0 px-0 py-4 fw-normal text-dark fw-bold ${isActive ? '' : 'collapsed'}`}
                                                type="button"
                                                onClick={() => toggleAccordion(index)}
                                                aria-expanded={isActive}
                                            >
                                                {item.question}
                                                <span className="ms-auto fs-5">
                                                    <span className="border pt-1 pb-2 px-2">
                                                    {isActive ? (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-dash" viewBox="0 0 16 16">
                                                            <path d="M3.5 8a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 0 1h-8a.5.5 0 0 1-.5-.5z" />
                                                        </svg>
                                                    ) : (
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" className="bi bi-plus" viewBox="0 0 16 16">
                                                            <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4z" />
                                                        </svg>
                                                    )}
                                                    </span>
                                                </span>
                                            </button>
                                        </h3>
                                        <div
                                            ref={(el) => {
                                                contentRefs.current[index] = el;
                                            }}
                                            style={{
                                                height: isActive ? `${contentRefs.current[index]?.scrollHeight}px` : '0px',
                                                overflow: 'hidden',
                                                transition: 'height 0.3s ease'
                                            }}
                                        >
                                            <div className="accordion-body px-0 pb-4 pt-0">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FAQ;
