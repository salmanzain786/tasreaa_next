// import React from "react";
const steps = [
  { number: "01", text: "Choose the Right Business Activity" },
  { number: "02", text: "Select Your Legal Structure" },
  { number: "03", text: "Register Your Trade Name" },
  { number: "04", text: "Obtain Initial Approvals" },
  { number: "05", text: "Pay the Necessary Fees and Obtain License" },
];

const StepsBusiness = () => {
  return (
    <div className="custom-padding">
      <div className="container-custom">
        <div className="  business-license-container">
          <h2 className="title">Steps to Get Your Business License</h2>
          <div className="row ">
            {steps.map((step, index) => (
              <div className="col-lg-4 col-md-4 col-sm-6 step-box" key={index}>
                <div className="step-number" data-number={step.number}>
                  {step.number}
                </div>
                <p className="step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepsBusiness;
