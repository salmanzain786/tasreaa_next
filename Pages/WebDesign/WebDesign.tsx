import GraphicTitle from "../../components/graphic/GraphicTitle";
import Graphictext from "../graphic/commongraphic/Graphictext";
import GraphicCard from "../../components/graphic/graphicservice/GraphicCard";
import WhyLicencecard from "../graphic/Lincescard/WhyLicencecard";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewsSwiper from "../../components/stories&success/ReviewSlider";
import WebCard from "../../components/web/WebCard";
import Helmet from 'react-helmet';

const WebDesign = () => {
  const cardDataWeb = [
    {
      title: "Expertise in the UAE Market",

      description:
        "We understand local trends and user behaviors, helping you attract the right audience with culturally relevant designs.",
    },

    {
      title: "SEO & Performance Optimization",

      description:
        "Our websites are optimized for fast load times and search engines, giving you a competitive edge.",
    },

    {
      title: "End-to-End Solutions",

      description:
        "From design to deployment, we provide full-service web design to bring your vision to life without the hassle.",
    },
  ];
  const webData = [
    {
      title: "Custom Website Design",
      description:
        "Stand out with a website uniquely tailored to your brand, delivering a seamless user experience that leaves a lasting impression.",
    },
    {
      title: "Responsive & Mobile-Optimized Design",
      description:
        "Reach your audience on any device with a fully responsive design that looks great on desktops, tablets, and smartphones.",
    },
    {
      title: "E-commerce Solutions",
      description:
        "Grow your business online with user-friendly e-commerce sites, optimized for both performance and conversions.",
    },
  ];

  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/webdesign" />
      </Helmet>
      <div>
        <div className="bg-gradient web-ms-title">
          {/* graphiic title section*/}
          <GraphicTitle
            className=""
            title="Transform Your Online"
            subtitle="Presence with Professional Web Design"
            showSubtitle={true}
            align="start"
            useFlex={true}
            customClass="web-title-page"
            subtitleClass={"subtitleClass "}
          />
        </div>
        {/* graphic text section*/}
        <Graphictext
          title="Creating Websites That Connect and Convert"
          description="Your website is your digital storefront, and first impressions matter. At Tasreea Business Center, we specialize in crafting websites that not only look stunning but are designed to engage users and drive results. Let us help you build a site that speaks to your brand and meets your business goals."
        />
        {/* graphc card sectoin */}
        <GraphicCard
          services={webData}
          extraClass="form-branding"
          cardtitle="Our Web Design Services"
        />
        {/* bottom 2card */}
        <WebCard />

        {/* why licencecard section */}
        <WhyLicencecard
          cardData={cardDataWeb}
          LeftTitle="Why Choose a Dual Licence?"
        />

        {/* heretohelp section */}
        <HereToHelp
          title="Let’s Create Your Digital Success Story"
          description="Ready to elevate your online presence? Contact us today to discuss your web design needs 
        and see how Tasreea Business Center can help you succeed."
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
        <ReviewsSwiper />
      </div></>
  );
};

export default WebDesign;
