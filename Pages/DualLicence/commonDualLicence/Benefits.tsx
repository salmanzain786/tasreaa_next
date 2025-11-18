// import React from "react";

export const benefitsData = {
  title: "Benefits of Having a Dual Licence",
  benefits: [
    {
      title: "Broader Market Access",
      description: "Tap into both free zone and mainland markets, increasing your customer reach.",
    },
    {
      title: "Operational Flexibility",
      description: "Conduct business without geographical restrictions, enhancing growth opportunities.",
    },
    {
      title: "Simplified Compliance",
      description: "Streamlined processes reduce bureaucratic hurdles, allowing you to focus on your business.",
    },
  ],
};

const Benefits = ({ data }: any) => {
  return (
    <div className="custom-padding">
      <div className="container-fluid benefits-container container-custom main-section">
        <h2 className="benefits-title">{data.title}</h2>
        <ul className="benefits-list">
          {data.benefits.map((benefit: { title: string; description: string }, index: number) => (
            <li key={index}>
              <span>{benefit.title}:</span>&nbsp;{benefit.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};


export default Benefits;
