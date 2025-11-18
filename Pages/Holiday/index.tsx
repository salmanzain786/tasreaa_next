"use client";

import HolidaySetup from "./Holidaysetup/HolidaySetup";

import Holdingtext from "./Holdingtext/Holdingtext";
import HolidayTable from "./HolidayTable/HolidayTable";
import GradientCard from "./GradientCards/GradientCard";
import Helmet from 'react-helmet';
import HereToHelp from "../../components/Heretohelp/HereToHelp";

const Holiday = () => {
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/holiday" />
      </Helmet>
    <div>
      {/* holiday setup section */}
      <HolidaySetup />

      {/* holiday table section */}
      <HolidayTable />
      {/* holidaytext section */}
      <Holdingtext />
      {/* gradient card section */}
      <GradientCard />
      {/* heretohelp section */}
      <HereToHelp
        title="We're Here To Help You!"
        description="Talk to one of our company formation experts about starting your business in the UAE"
        buttonText="Book A Free Consultation"
        buttonLink="#"
      />
    </div>
    </>
  );
};

export default Holiday;
