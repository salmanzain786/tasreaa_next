"use client";

import CalculateBusines from "./commonHome/CalculateBusines";
import "./home.css";
import GetEveryThing from "./commonHome/GetEveryThing";
import Banner from "../../components/banner/Banner";
import HereToHelp from "../../components/Heretohelp/HereToHelp";
import ReviewsSwiper from "../../components/stories&success/ReviewSlider";
import HowWeWork from "../../components/home/HowWeWork";
import Vision from "./commonHome/Vision";
import OurClients from "../../components/ourclients/OurClients";
import Helmet from 'react-helmet';

const Home = () => {
  return (
    <>
      <Helmet>
        <link rel="canonical" href="https://tasreea.ae/" />
      </Helmet>
      <div className="bg-gradient ">
        <div className="container-custom">
          <Banner></Banner>
          <Vision></Vision>
        </div>
      </div>
      <div className="bg-gradients ">
        <div className="container-custom">
          <CalculateBusines />
          <GetEveryThing />
        </div>
      </div>

      <OurClients />
      {/* <MeetExpert /> */}
      <div className="container-custom p-40px">
        <HowWeWork></HowWeWork>

        <HereToHelp
          title="We're Here To Help"
          description="Connect with our advisory team to receive expert guidance on starting your business in the UAE. We simplify the entire process for you."
          buttonText="Book A Free Consultation"
          buttonLink="#"
        />
        <ReviewsSwiper />
      </div>
    </>
  );
};

export default Home;
