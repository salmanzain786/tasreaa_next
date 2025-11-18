import "./Branding.css";
import GraphicTitle from "../../components/graphic/GraphicTitle";
import Graphictext from "../graphic/commongraphic/Graphictext";
import GraphicCard from "../../components/graphic/graphicservice/GraphicCard";
import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewsSwiper from "../../components/stories&success/ReviewSlider";
import Graphicbottomcard from "../../components/graphic/graphicservice/Graphicbottomcard";
import Helmet from 'react-helmet';

const Branding = () => {
  const cardDataBranding = [
    {
      title: "Local Market Expertise",

      description:
        "With years of experience in the UAE, we understand the local audience and business landscape.",
    },

    {
      title: "Quality & Creativity",
      description:
        "Every brand is unique, and so are our solutions. We provide customized strategies to bring out the best in your brand.",
    },

    {
      title: "Dedicated Team",
      description:
        " Our team of branding experts is committed to helping you achieve your business goals through strong brand identity.",
    },
  ];

  // branding card
  const anotherServices = [
    {
      title: "Logo Design",
      description:
        "Transform your brand vision into a distinct, impactful logo that makes a memorable first impression.",
    },
    {
      title: "Brand Identity Development",
      description:
        "Define your brand’s personality, voice, and values. We help craft a comprehensive identity that aligns with your business goals.",
    },
    {
      title: "Visual Branding",
      description:
        "Create a cohesive look across all platforms with customized visuals, including color schemes, typography, and imagery.",
    },
  ];
  const brandingData = [
    {
      title: "Digital Branding",
      description:
        "From social media presence to online advertisements, we optimize your digital footprint to enhance brand recognition.",
    },
    {
      title: "Brand Guidelines",
      description:
        "Ensure consistency in your brand messaging with a set of guidelines for colors, fonts, and design elements.",
    },
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/branding" />
      </Helmet>
      <div className="brandingWrapper">
        <div className="bg-gradient ">
          {/* graphiic title */}
          <GraphicTitle
            title="Elevate Your Brand with"
            subtitle="Tasreea Business Center"
            maxWidth="700px"
            showSubtitle={true}
            useFlex={true}
            quoteRightClass={"branding-quitright"}
            quoteLeftClass={"branding-quitleft"}
            subtitleClass={"subtitleClass"}
            align={"start"}
          />
        </div>
        <Graphictext
          title="Make a Lasting Impression"
          description="Your brand is more than a logo—it’s the face of your business, the voice of your values, and the experience you provide to your clients. At Tasreea Business Center, we specialize in building brands that not only stand out but resonate in the UAE market. Let’s create a brand that tells your story and connects with your audience."
        />

        {/* <GraphicCard extraClass="form-branding"  /> */}
        <GraphicCard
          services={anotherServices}
          extraClass="form-branding"
          cardtitle="Our Branding Services
"
        />
        {/*Bottom 2 Cards */}
        <Graphicbottomcard data={brandingData} />
        <WhyLicencecard
          cardData={cardDataBranding}
          LeftTitle="Why Choose a Dual Licence?"
        />
        <HereToHelp
          title="Ready to Design Your Success?"
          description="Let’s discuss how we can bring your brand’s vision to life.
                 Contact us for a consultation and experience the difference 
                 that professional design can make."
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />

        <ReviewsSwiper />
      </div>
    </>
  );
};

export default Branding;
