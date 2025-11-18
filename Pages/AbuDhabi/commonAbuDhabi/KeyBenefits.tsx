import React from "react";

type Benefit = {
    title: string;
    description: string;
};

type KeyBenefitsProps = {
    title: React.ReactNode;
    benefits: Benefit[];
};

const KeyBenefits: React.FC<KeyBenefitsProps> = ({ title, benefits }) => {
    // Calculate responsive column size based on number of benefits
    // const getColumnSize = (totalBenefits: number) => {
    //     if (totalBenefits <= 2) return "col-md-6";
    //     if (totalBenefits === 3) return "col-md-4";
    //     if (totalBenefits === 4) return "col-md-3";
    //     if (totalBenefits <= 6) return "col-md-4";
    //     if (totalBenefits <= 8) return "col-md-3";
    //     return "col-md-2"; // For 9+ benefits
    // };

    // const columnClass = getColumnSize(benefits.length);

    return (
        <div className="container-custom my-5">
            <div className="benefits-section">
                <div className="row g-3 gx-lg-4">
                    <div className="col-12 col-md-2 text-white">
                        <div className="fw-bold fs-1 lh-3 mb-0">
                            {title}
                        </div>
                    </div>
                    <div className="col-12 col-md-10">
                        <div className="row g-3 gx-lg-4">
                            {benefits.map((benefit, idx) => (
                                <div className="col-md-3 col-12" key={idx}>
                                    <div className="benefit-box">
                                        <div className="mb-3 fw-medium fs-4">{benefit.title}</div>
                                        <p className="mb-0 fs-5 lh-5">
                                            {benefit.description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KeyBenefits;
