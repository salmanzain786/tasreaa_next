import React from "react";

type Benefit = {
    title: string;
    description: string;
};

type KeyBenefitsProps = {
    benefits: Benefit[];
    heading?: React.ReactNode;
};

const KeyBenefits: React.FC<KeyBenefitsProps> = ({
    benefits,
    heading = (
        <>
            Key<br />Benefits
        </>
    ),
}) => {
    // Calculate responsive column size based on number of benefits
    const getColumnSize = (totalBenefits: number) => {
        if (totalBenefits <= 2) return "col-md-6";
        if (totalBenefits === 3) return "col-md-4";
        if (totalBenefits === 4) return "col-md-3";
        if (totalBenefits <= 6) return "col-md-4";
        if (totalBenefits <= 8) return "col-md-3";
        return "col-md-2"; // For 9+ benefits
    };

    const columnClass = getColumnSize(benefits.length);

    return (
        <div className="container mb-5">
            <div className="benefits-section">
                <div className="row g-3 gx-lg-4">
                    <div className="col-12 col-md-2 text-white ">
                        <div className="fw-bold fs-1 lh-1 mb-0">
                            {heading}
                        </div>
                    </div>
                    <div className="col-12 col-md-10">
                        <div className="row g-3 gx-lg-4">
                            {benefits.map((benefit, idx) => (
                                <div className={`${columnClass} col-12`} key={idx}>
                                    <div className="benefit-box">
                                        <div className="benefit-title">{benefit.title}</div>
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
