"use client";

import Link from "next/link";

const BlogCard = () => {
  return (
    <div className="card-main-section">
      <div className="custom-padding">
        <div className="container-fluid container-custom">
          <div className="row align-items-center gx-5">
            {/* Image Section (Left Side) */}
            <div className="col-lg-7 col-md-12">
              <Link href="/blogs/verify-business-uae">
                <div className="image-placeholder rounded-3 overflow-hidden">
                  {/* Replace with the actual image */}
                  <img
                    src="https://plus.unsplash.com/premium_photo-1664300897998-d2522c523b08?q=80&w=1170"
                    alt="Tech Startups in the Middle East"
                    className="img-fluid"
                  />
                </div>
              </Link>
            </div>

            {/* Content Section (Right Side) */}
            <div className="col-lg-5 col-md-12 right-side">
              <div className="tag">Business & Innovation</div>
              <Link href="/blogs/verify-business-uae" style={{ textDecoration: 'none', color: 'inherit' }}>
                <h2 className="title">
                  How to Verify if a Business Is Truly Registered in the UAE
                </h2>
              </Link>
              <p className="description">
              When dealing with a company, one essential question to ask is: "Is this business legitimate?"
Unfortunately, scams and fraudulent entities do exist, and many people have fallen victim to deceptive practices. Verifying a company's legitimacy is a crucial precaution to protect yourself from suspicious offers or "too good to be true" deals. Illegitimate companies often commit fraud and disappear without a trace, leaving victims with financial losses and no legal recourse.

              </p>

              {/* Poster / Author Section */}
              <div className="poster-section d-flex align-items-center mt-3">
                <div className="poster-avatar"></div>
                <div className="poster-info ms-3">
                  <p className="poster-name">Jane Doe</p>
                  <p className="poster-role">Author / Startup Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
