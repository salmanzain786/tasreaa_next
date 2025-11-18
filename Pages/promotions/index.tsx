import GraphicTitle from "../../components/graphic/GraphicTitle";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import SalonBuisnes from "../../components/SalonBusni/SalonBuisnes";
import "./promotion.css";
import Helmet from 'react-helmet';

const Promotions = () => {
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/promotions" />
      </Helmet>
      <div className="promotion">
        <div className="bg-gradient ">
          {/* graphiic title */}
          <GraphicTitle
            title="Ongoing Promotion"
            maxWidth="700px"
            showSubtitle={true}
            useFlex={true}
            quoteRightClass={"branding-quitright"}
            quoteLeftClass={"branding-quitleft"}
            subtitleClass={"subtitleClass"}
            align={"start"}
          />
        </div>
        <SalonBuisnes />

        {/* here to help section */}
        <HereToHelp
          title="Ready to Design Your Success?"
          description="Let’s discuss how we can bring your brand’s vision to life.
Contact us for a consultation and experience the difference 
that professional design can make."
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
      </div>
    </>
  );
};

export default Promotions;
