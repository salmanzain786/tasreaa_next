"use client";

import React, { useState } from "react";

const licenseOptions = [
  "Commercial License",
  "Industrial License",
  "Professional License",
  "Tourism License",
  "Freelance Permit",
];

const LetsTalk = () => {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    license: "",
    message: "",
  });
  const [showDropdown, setShowDropdown] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLicenseSelect = (license: string) => {
    setForm({ ...form, license });
    setShowDropdown(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setShowThanks(false);

    try {
      const response = await fetch('https://mail.tasreea.ae//send_mail.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain',
        },
        body: JSON.stringify({
          to: "salmanzaindev@gmail.com",
          subject: "Contact Form New Submission",
          body: `
            Name: ${form.fullName}<br>
            Email: ${form.email}<br>
            Mobile: ${form.mobile}<br>
            Business License: ${form.license}<br>
            Message: ${form.message}<br>
          `.trim()
        })
      });

      if (response.ok) {
        setSubmitStatus("success");
        setShowThanks(true);
        setForm({
          fullName: "",
          email: "",
          mobile: "",
          license: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
      }
    } catch (error) {
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    
      <form className="d-flex flex-column justify-content-between h-100" onSubmit={handleSubmit}>
        <div className="-inside">
          <h2>Lets Talk</h2>
          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Type Full Name"
              name="fullName"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="email"
              className="form-control"
              placeholder="Email Address"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              type="tel"
              className="form-control"
              placeholder="Mobile Number"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              required
            />
          </div>
          <div
            className="form-group position-relative"
            tabIndex={0}
            onBlur={() => setTimeout(() => setShowDropdown(false), 100)}
          >
            <input
              type="text"
              className="form-control"
              placeholder="Select Business License"
              name="license"
              readOnly
              value={form.license}
              onFocus={() => setShowDropdown(true)}
              required
            />
            {showDropdown && (
              <div className="rounded-lg flex flex-wrap select-business">
                {licenseOptions.map((license) => (
                  <button
                    type="button"
                    key={license}
                    className={`border-0 ${form.license === license ? "active" : ""}`}
                    onClick={() => handleLicenseSelect(license)}
                  >
                    {license}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="form-group">
            <input
              type="text"
              className="form-control"
              placeholder="Type Your Message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="btn-submit">
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>
        {showThanks && submitStatus === "success" && (
          <div className="alert alert-success mt-3">
            Thank you! We have received your message.
          </div>
        )}
        {submitStatus === "error" && (
          <div className="alert alert-danger mt-3">
            Sorry, there was an error sending your message. Please try again.
          </div>
        )}
      </form>
    
  );
};

export default LetsTalk;