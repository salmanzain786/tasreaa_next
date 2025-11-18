import "./PhotoVideo.css";
import OurServicesSec from "../PhotoVideo/Components/OurServicesSec";
import OurProcessSec from "./Components/OurProcessSec";
import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewSlider from "../../components/stories&success/ReviewSlider";
import Helmet from 'react-helmet';
import GraphicTitle from "../../components/graphic/GraphicTitle";

function PhotoVideo() {
  const cardData = [
    {
      title: "Experienced Professionals",
      description:
        "Our team has years of experience in photography and videography across diverse industries, ensuring top-notch quality for every project.",
    },
    {
      title: "Customized Solutions",
      description:
        "We take the time to understand your brand and vision, delivering visuals that resonate with your audience.",
    },
    {
      title: "Full-Service Support",
      description:
        "From planning to final delivery, we manage every step of the process, so you can focus on what matters—your business.",
    },
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/photo" />
      </Helmet>
      {/* Banner Title */}
      
      <div className="bg-gradient ">
          <GraphicTitle
            title="Capture Your Vision"
            subtitle="with Professional Photography & Videography"
            showSubtitle={true}
            useFlex={false}
            // maxWidth="700px"
            align="start"
            titleClass="my-custom-title"
            subtitleClass="my-custom-subtitle"
            quoteLeftClass="custom-quote-left"
            quoteRightClass="custom-quote-right"
          />
          <div
            className="aboutFormPart d-block d-md-none pb-5 position-relative"
            style={{ zIndex: 999 }}
          >
           
          </div>
        </div>

      {/* Elevate Section */}
      <div className="custom-padding">
        <div className="container-custom">
          <div className="container-fluid">
            <div className="ele-section mt-5">
              <h4>Elevate Your Brand with Stunning Visuals</h4>
              <p>
                At Tasreea Business Center, we provide a full suite of
                photography and videography services tailored to showcase your
                products, brand, and projects in the best light. Our experienced
                team is dedicated to creating high-quality visuals that engage
                and inspire your audience.
              </p>
            </div>

            {/* Our Services Section */}
            <OurServicesSec />
            <OurProcessSec />
          </div>
        </div>
      </div>

      <WhyLicencecard
        cardData={cardData}
        LeftTitle="Why Choose Tasreea Business Center?"
      />

      <HereToHelp
        title="Let's make your brand stand out"
        description="with captivating photography and videography. Contact us today to discuss your needs and discover how Tasreea Business Center can elevate your brand."
        buttonText="Book A Free Consultation"
        buttonLink="#"
      />
      <ReviewSlider />
    </>
  );
}

export default PhotoVideo;
