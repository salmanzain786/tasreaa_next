// import React from "react";
import "./graphic.css";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import GraphicCard from "../../components/graphic/graphicservice/GraphicCard";
import Graphictext from "./commongraphic/Graphictext";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewsSwiper from "../../components/stories&success/ReviewSlider";
import WhyLicencecard from "./Lincescard/WhyLicencecard";
import Graphicbottomcard from "../../components/graphic/graphicservice/Graphicbottomcard";
import Helmet from 'react-helmet';

const cardData = [
  {
    title: "Market Knowledge",
    description:
      "Our team has extensive experience in the UAE market, delivering designs that resonate locally and attract attention.",
  },
  {
    title: "Quality & Creativity",
    description:
      "We combine quality, creativity, and strategic design principles to create visuals that stand out and perform.",
  },
  {
    title: "Quick Turnaround",
    description:
      "Need something fast? Our team is equipped to handle urgent requests without compromising on quality.",
  },
];
const brandingData = [
  {
    title: "Event & Banner Design",
    description:
      "Get high-quality banners and event designs that represent your brand professionally and attractively, creating a seamless visual experience for your audience.",
  },
  {
    title: "Corporate & Presentation Design",
    description:
      "Professional designs for presentations, reports, and corporate materials that maintain your brand’s image and communicate with precision.",
  },
];

const Graphic = () => {
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/graphic" />
      </Helmet>
      <div className="grapics-main">
        <div className="bg-gradient ">
          {/* graphiic title */}
          <GraphicTitle
            title="Make Your Brand"
            subtitle="Stand Out with Expert
           Graphic Design"
            showSubtitle={true}
            align="start"
            useFlex={true}
          />
        </div>
        {/* graphic text section*/}
        <Graphictext
          title="High-Impact Designs for Every Platform"
          description="When it comes to visuals, your brand deserves to make an impression. At Tasreea Business Center, we offer a full range of graphic design services tailored for maximum impact across social media, billboards, posters, and more. From bold designs to targeted visuals, we ensure your brand captures attention and communicates effectively."
        />
        {/* graphic card extra class section*/}
        <GraphicCard
          extraClass="form-branding"
          cardtitle="Our Graphic Design Services"
        />
        {/* graphic bottom card */}
        <Graphicbottomcard data={brandingData} />
        {/* why lincencecard section */}
        <WhyLicencecard
          cardData={cardData}
          LeftTitle="Why Choose a Dual Licence?"
        />

        {/* heretohelp section */}
        <HereToHelp
          title="Get Designs that Capture Attention"
          description="Bring your vision to life with graphic design that gets noticed. Contact us today 
       for a consultation and discover how Tasreea Business Center 
       can elevate your brand through expert design."
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />

        {/* reviewsswiper section */}
        <ReviewsSwiper />
      </div>
    </>
  );
};

export default Graphic;
