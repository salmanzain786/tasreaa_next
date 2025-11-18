"use client";

import Link from "next/link";

const blogData = [
  {
    id: 1,
    category: "Golden Visa",
    title: "Can Golden Visa Holders Work Without Company Sponsorship in Dubai?",
    description: "The UAE's Golden Visa has often been described as a game changer, and for good reason. It offers long-term residency to investors, professionals, entrepreneurs, and their families, eliminating the stress of frequent renewals.",
    image: "https://plus.unsplash.com/premium_photo-1664300897998-d2522c523b08?q=80&w=1170",
    name: "Emily Carter",
    time: "2 hours ago",
    link: "/blogs/golden-visa-work-rights",
  },
  {
    id: 2,
    category: "Health Insurance",
    title: "Learn What Health Insurance Covers and How It Works Across the Emirates",
    description: "The UAE is renowned for having one of the most advanced healthcare systems in the world. To access these top-tier medical facilities, having valid health insurance is essential.",
    image: "https://plus.unsplash.com/premium_photo-1664300897998-d2522c523b08?q=80&w=1170",
    name: "Omar Alvi",
    time: "Yesterday",
    link: "/blogs/health-insurance-uae-guide",
  },

];


const BusinessCards = () => {
  return (
    <div className="container-fluid custom-padding">
      <div className="container-custom container-fluid">
        {[0, 3, 6].map((startIndex) => (
          <div key={startIndex} className="row custom-row">
            {blogData.slice(startIndex, startIndex + 3).map((blog) => (
              <div key={blog.id} className="col-lg-4 col-md-6 mb-4">
                <Link href={blog.link} style={{ textDecoration: 'none', color: 'inherit' }}>
                  <div className="card business-card">
                    <div className="business-tag">{blog.category}</div>
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="image-placeholder img-fluid"
                    />
                    <div className="card-body text-center">
                      <div className="card-title">{blog.title}</div>
                      <p className="card-text">{blog.description}</p>
                      <div className="poster-section d-flex align-items-center mt-3">
                        <div className="poster-avatar"></div>
                        <div className="poster-info ms-3">
                          <p className="poster-name">{blog.name}</p>
                          <p className="poster-role">{blog.time}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BusinessCards;
