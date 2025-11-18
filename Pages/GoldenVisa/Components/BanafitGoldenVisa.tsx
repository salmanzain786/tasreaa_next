const golderVisa1 = "/images/golderVisa1.png"; // Adjust the path accordingly
const golderVisa2 = "/images/golderVisa2.png"; // Adjust the path accordingly
const golderVisa3 = "/images/golderVisa3.png"; // Adjust the path accordingly
import {
  CalendarIcon,
  KeyIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from "@heroicons/react/16/solid";

function BanafitGoldenVisa() {
  return (
    <div className="custom-padding">
      <div className="container-custom">
        <div className="container-fluid">
          <div className="banafitGolden">
            <div className="banafitGoldenImg">
              <img
                src={golderVisa1}
                alt="visa-img"
                className="img-banner-visa"
              />

              <div className="positionImg-visa">
                <img src={golderVisa2} alt="visa-img" />
                <h4>The Benefits of the UAE Golden Visa</h4>
              </div>
            </div>
          </div>

          <div className="banafitCont">
            <div className="row">
              <div className="col-lg-8">
                <div className="banafitLeft">
                  <p>
                    The UAE Golden Visa is an excellent opportunity for people
                    looking to live, work, or invest in the UAE. It's designed
                    to make it easier for individuals and entrepreneurs to enter
                    and stay in the country with less hassle and stress than is
                    traditionally involved in the process. Here are five of the
                    most significant benefit of Golden Visa UAE:
                  </p>

                  <div className="row">
                    <div className="col-md-6 mt-4">
                      <div className="gradient-card">
                        <div className="card-title">
                          <span>
                            <CalendarIcon
                              width={24}
                              height={23}
                              color="#9DCD7B"
                            />
                          </span>{" "}
                          <h2>10-year residency</h2>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="gradient-card">
                        <div className="card-title">
                          <span>
                            <KeyIcon width={24} height={23} color="#9DCD7B" />
                          </span>{" "}
                          <h2>100% business ownership</h2>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="gradient-card">
                        <div className="card-title">
                          <span>
                            <UserGroupIcon
                              width={24}
                              height={23}
                              color="#9DCD7B"
                            />
                          </span>{" "}
                          <h2>Family sponsorship</h2>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mt-4">
                      <div className="gradient-card">
                        <div className="card-title">
                          <span>
                            <ShieldCheckIcon
                              width={24}
                              height={23}
                              color="#9DCD7B"
                            />
                          </span>{" "}
                          <h2>Renewable every 10 years</h2>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="goldenRight mt-lg-0 mt-4">
                  <img src={golderVisa3} alt="golden-img" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BanafitGoldenVisa;
