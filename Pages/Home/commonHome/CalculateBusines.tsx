"use client";

import { ArrowLeftIcon } from "@heroicons/react/16/solid";
import { useState } from "react";
import { Row, Col, Tab, Nav, Form, Button } from "react-bootstrap";

const CalculateBusiness = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [visaCount, setVisaCount] = useState(0);
  
  // Form data state
  const [formData, setFormData] = useState({
    businessActivity: '',
    owners: '',
    visaCount: 0,
    startPlan: '',
    commercialSpace: '',
    businessName: '',
    fullName: '',
    email: '',
    phone: '',
    nationality: ''
  });

  // Track which steps are completed
  const [completedSteps, setCompletedSteps] = useState(new Set<number>());
  
  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Validation functions for each step
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};
    
    switch (step) {
      case 1:
        if (!formData.businessActivity) {
          newErrors.businessActivity = 'Please select a business activity';
        }
        break;
      case 2:
        if (!formData.owners) {
          newErrors.owners = 'Please select number of owners';
        }
        break;
      case 3:
        // Visa count can be 0, so no validation needed
        break;
      case 4:
        if (!formData.startPlan) {
          newErrors.startPlan = 'Please select when you plan to start';
        }
        break;
      case 5:
        if (!formData.commercialSpace) {
          newErrors.commercialSpace = 'Please select commercial space type';
        }
        break;
      case 6:
        if (!formData.businessName) {
          newErrors.businessName = 'Please select or enter business name option';
        }
        break;
      case 7:
        if (!formData.fullName) newErrors.fullName = 'Full name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.nationality) newErrors.nationality = 'Nationality is required';
        
        // Basic email validation
        if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setCompletedSteps(prev => new Set([...prev, activeStep]));
      
      // Only advance to next step if current step is validated
      if (activeStep < 8) {
        setActiveStep(activeStep + 1);
      }
      setErrors({}); // Clear errors when moving to next step
    }
  };

  const handleStepClick = (step: number) => {
    // Only allow navigation to completed steps or the next immediate step
    if (step <= activeStep || completedSteps.has(step - 1)) {
      setActiveStep(step);
      setErrors({}); // Clear errors when navigating
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const isStepAccessible = (step: number) => {
    return step <= activeStep || completedSteps.has(step - 1);
  };

  return (
    <>
      <div id="cost-calculator" className="business-setup-container d-flex justify-content-center container-custom">
        <Row className="w-100 d-flex justify-content-center pb-5 custom-main-padding">
          <Col md={5} className="business-title d-flex">
            <h2 className="Calculate fs-1 fw-bold">
              Get Your Instant Abu Dhabi Business Setup Cost Estimate

            </h2>
          </Col>
          <Col
            md={7}
            className="d-flex justify-content-center business-info-main"
          >
            <div className="business-form">
              <h5 className="business-form-title">
                {activeStep === 8 ? (
                  <>
                    <span className="thank-you-subtext">
                      Thank You
                      <br />
                      for submitting your info <br />
                    </span>
                    <span className="contact-you-subtext">
                      Our team will contact you shortly
                    </span>
                  </>
                ) : (
                  <>
                    Tell us about your business

                  </>
                )}
              </h5>
              <div className="business-form-ui">
                <Tab.Container activeKey={`step${activeStep}`}>
                  <Nav className="stepper d-flex align-items-center position-relative">
                    {activeStep !== 8 &&
                      [1, 2, 3, 4, 5, 6, 7].map((step) => (
                        <div key={step} className="d-flex align-items-center steps-parent">
                          <Nav.Item
                            className={`stepper-item position-relative d-flex align-items-center ${
                              activeStep === step ? "active-step" : ""
                            } ${completedSteps.has(step) ? "completed-step" : ""} ${
                              !isStepAccessible(step) ? "disabled-step" : ""
                            }`}
                          >
                            <div
                              className={`step-circle ${!isStepAccessible(step) ? "disabled" : ""}`}
                              onClick={() => isStepAccessible(step) && handleStepClick(step)}
                              style={{
                                cursor: isStepAccessible(step) ? "pointer" : "not-allowed",
                                opacity: isStepAccessible(step) ? 1 : 0.5
                              }}
                            >
                              {completedSteps.has(step) ? "✓" : step}
                            </div>
                          </Nav.Item>
                          {step !== 7 && <div className="step-line"></div>}
                        </div>
                      ))}
                  </Nav>

                  <Tab.Content>
                    {[1, 2, 3, 4, 5, 6, 7].map((step) => (
                      <Tab.Pane key={step} eventKey={`step${step}`}>
                        {step === 1 && (
                          <>
                            <h6 className="business-form-title">
                              What is your Primary Business Activity?
                            </h6>
                            <Form.Group>
                              <Form.Select 
                                className={`custom-select ${errors.businessActivity ? 'is-invalid' : ''}`}
                                value={formData.businessActivity}
                                onChange={(e) => handleInputChange('businessActivity', e.target.value)}
                              >
                                <option value="" className="opti-clr">
                                  Type your Business Activity
                                </option>
                                <option value="trading" className="opti-clr">
                                  Trading
                                </option>
                                <option value="consulting" className="opti-clr">
                                  Consulting
                                </option>
                              </Form.Select>
                              {errors.businessActivity && (
                                <div className="text-danger small mt-1">{errors.businessActivity}</div>
                              )}
                            </Form.Group>
                          </>
                        )}
                        {step === 2 && (
                          <>
                            <h6 className="business-form-title mb-4">
                              How Many Owners will be involved?
                            </h6>
                            <Form.Group>
                              <Form.Check
                                type="radio"
                                label="Single"
                                name="owners"
                                id="Single"
                                checked={formData.owners === 'single'}
                                onChange={() => handleInputChange('owners', 'single')}
                              />
                              <Form.Check
                                type="radio"
                                label="Multiple"
                                name="owners"
                                id="Multiple"
                                checked={formData.owners === 'multiple'}
                                onChange={() => handleInputChange('owners', 'multiple')}
                              />
                              <Form.Check
                                type="radio"
                                label="Not Sure"
                                name="owners"
                                id="NotSure"
                                checked={formData.owners === 'not_sure'}
                                onChange={() => handleInputChange('owners', 'not_sure')}
                              />
                            </Form.Group>
                            {errors.owners && (
                              <div className="text-danger small mt-1">{errors.owners}</div>
                            )}
                          </>
                        )}
                        {step === 3 && (
                          <>
                            <h6 className="business-form-title mb-5">
                              Will you require Visa(s)?
                            </h6>
                            <div className="visa-counter d-flex align-items-center ms-4">
                              <Button
                                variant="light"
                                onClick={() => {
                                  const newCount = Math.max(0, visaCount - 1);
                                  setVisaCount(newCount);
                                  handleInputChange('visaCount', newCount);
                                }}
                              >
                                -
                              </Button>
                              <span className="visa-count mx-3">
                                {visaCount}
                              </span>
                              <Button
                                variant="light"
                                onClick={() => {
                                  const newCount = visaCount + 1;
                                  setVisaCount(newCount);
                                  handleInputChange('visaCount', newCount);
                                }}
                              >
                                +
                              </Button>
                            </div>
                          </>
                        )}
                        {step === 4 && (
                          <>
                            <h6 className="business-form-title mb-4">
                              When do you plan to start a company?
                            </h6>
                            <Form.Group>
                              <Form.Check
                                type="radio"
                                label="Immediately"
                                name="startPlan"
                                checked={formData.startPlan === 'immediately'}
                                onChange={() => handleInputChange('startPlan', 'immediately')}
                              />
                              <Form.Check
                                type="radio"
                                label="Within 1 month"
                                name="startPlan"
                                checked={formData.startPlan === 'within_1_month'}
                                onChange={() => handleInputChange('startPlan', 'within_1_month')}
                              />
                              <Form.Check
                                type="radio"
                                label="Within 2 months"
                                name="startPlan"
                                checked={formData.startPlan === 'within_2_months'}
                                onChange={() => handleInputChange('startPlan', 'within_2_months')}
                              />
                              <Form.Check
                                type="radio"
                                label="After 2 months"
                                name="startPlan"
                                checked={formData.startPlan === 'after_2_months'}
                                onChange={() => handleInputChange('startPlan', 'after_2_months')}
                              />
                            </Form.Group>
                            {errors.startPlan && (
                              <div className="text-danger small mt-1">{errors.startPlan}</div>
                            )}
                          </>
                        )}
                        {step === 5 && (
                          <>
                            <h6 className="business-form-title mb-4">
                              Type of Commercial Space Required
                            </h6>
                            <Form.Group>
                              <Form.Check
                                type="radio"
                                label="Virtual Office"
                                name="commercialSpace"
                                checked={formData.commercialSpace === 'virtual'}
                                onChange={() => handleInputChange('commercialSpace', 'virtual')}
                              />
                              <Form.Check
                                type="radio"
                                label="Physical Office"
                                name="commercialSpace"
                                checked={formData.commercialSpace === 'physical'}
                                onChange={() => handleInputChange('commercialSpace', 'physical')}
                              />
                            </Form.Group>
                            {errors.commercialSpace && (
                              <div className="text-danger small mt-1">{errors.commercialSpace}</div>
                            )}
                          </>
                        )}
                        {step === 6 && (
                          <>
                            <h6 className="business-form-title">
                              Do you have a business name in mind?
                            </h6>
                            <Form.Group>
                              <Form.Select 
                                className={`custom-select ${errors.businessName ? 'is-invalid' : ''}`}
                                value={formData.businessName}
                                onChange={(e) => handleInputChange('businessName', e.target.value)}
                              >
                                <option value="" className="opti-clr">
                                  Select your Business Name Option
                                </option>
                                <option value="have_name" className="opti-clr">
                                  Yes, I have a name
                                </option>
                                <option value="need_help" className="opti-clr">
                                  Need help choosing
                                </option>
                              </Form.Select>
                              {errors.businessName && (
                                <div className="text-danger small mt-1">{errors.businessName}</div>
                              )}
                            </Form.Group>
                          </>
                        )}
                        {step === 7 && (
                          <>
                            <h6 className="business-form-title">
                              Personal Info
                            </h6>
                            <Form.Group controlId="fullName">
                              <Form.Control
                                type="text"
                                placeholder="Full Name"
                                className={`custom-input ${errors.fullName ? 'is-invalid' : ''}`}
                                value={formData.fullName}
                                onChange={(e) => handleInputChange('fullName', e.target.value)}
                              />
                              {errors.fullName && (
                                <div className="text-danger small mt-1">{errors.fullName}</div>
                              )}
                            </Form.Group>
                            <Form.Group controlId="email">
                              <Form.Control
                                type="email"
                                placeholder="Email"
                                className={`custom-input ${errors.email ? 'is-invalid' : ''}`}
                                value={formData.email}
                                onChange={(e) => handleInputChange('email', e.target.value)}
                              />
                              {errors.email && (
                                <div className="text-danger small mt-1">{errors.email}</div>
                              )}
                            </Form.Group>
                            <Form.Group controlId="phone">
                              <Form.Control
                                type="text"
                                placeholder="Phone Number"
                                className={`custom-input ${errors.phone ? 'is-invalid' : ''}`}
                                value={formData.phone}
                                onChange={(e) => handleInputChange('phone', e.target.value)}
                              />
                              {errors.phone && (
                                <div className="text-danger small mt-1">{errors.phone}</div>
                              )}
                            </Form.Group>
                            <Form.Group controlId="nationality">
                              <Form.Control
                                type="text"
                                placeholder="Nationality"
                                className={`custom-input ${errors.nationality ? 'is-invalid' : ''}`}
                                value={formData.nationality}
                                onChange={(e) => handleInputChange('nationality', e.target.value)}
                              />
                              {errors.nationality && (
                                <div className="text-danger small mt-1">{errors.nationality}</div>
                              )}
                            </Form.Group>
                          </>
                        )}
                        
                        <div className="next-btn-container d-flex">
                          {activeStep > 1 && (
                            <Button
                              onClick={() => setActiveStep(activeStep - 1)}
                              className="prev-btn"
                            >
                              <ArrowLeftIcon
                                className="ms-2"
                                width={40}
                                height={40}
                              />
                            </Button>
                          )}
                          {activeStep < 8 && (
                            <div className="btn-submit btn-next">
                              <button onClick={handleNext}>
                                {activeStep === 7 ? "Submit" : "Next Step"}
                              </button>
                            </div>
                          )}
                        </div>
                      </Tab.Pane>
                    ))}

                    {/* Step 8: Thank You Page */}
                    <Tab.Pane eventKey="step8"></Tab.Pane>
                  </Tab.Content>
                </Tab.Container>
              </div>
            </div>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default CalculateBusiness;