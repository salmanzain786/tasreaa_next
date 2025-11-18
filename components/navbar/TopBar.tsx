import Link from "next/link";
import CountryDropdown from "./CountryDropdown";
const wh = "/images/icons/wh.svg";
const call = "/images/icons/call.svg";
const email = "/images/icons/email.svg";
// const mLogo = "/images/middle-logo.svg";
const pinnt = "/images/icons/pint.svg";
const fb = "/images/icons/fb.svg";
const x = "/images/icons/x.svg";
const li = "/images/icons/li.svg";
const insta = "/images/icons/insta.svg";

const TopBar = () => {
  return (
    <div className="top-bar-parent">
      <div className="top-bar-wrapper">
        <ul className="contact">
          <li>
            <a
              href="https://wa.me/+97102523934"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={wh} alt="WH" />
              <span>WhatsApp Us</span>
            </a>
          </li>

          <li>
            <Link href="/contact">
              <img src={call} alt="call" />
              <span>Contact Us</span>
            </Link>
          </li>

          <li>
            <a href="mailto:info@tasreea.ae">
              <img src={email} alt="email" />
              <span>Email Us</span>
            </a>
          </li>
        </ul>


        <div className="end-icons-wrapper top-left-wrapper">
          <ul>
            <li>
              <a>
                <img src={pinnt} alt="Pint" />
              </a>
            </li>
            <li>
              <a>
                <img src={fb} alt="Pint" />
              </a>
            </li>
            <li>
              <a>
                <img src={x} alt="Pint" />
              </a>
            </li>
            <li>
              <a>
                <img src={li} alt="Pint" />
              </a>
            </li>
            <li>
              <a>
                <img src={insta} alt="Pint" />
              </a>
            </li>
            <li>
              <CountryDropdown
                onChange={(data: any) => console.log(data)}
              ></CountryDropdown>
            </li>
          </ul>

          <ul>

            <li className="d-flex gap-1">
              <a href="https://businesscenter.tasreea.ae/" target="_blank" className="btn btn-light fs-6 border-0 rounded-pill px-3 py-2 " style={{
                color: "#76a356ff", fontSize:"14px !important"
              }}>
                Office Spaces
              </a>

              <Link href="/goldenvisa" className="btn text-white border-0 rounded-pill  px-3 py-2" style={{
                background: "linear-gradient(45deg, #bf8017, #ffc32f ,#bf8017)", fontSize:"14px !important"
              }}>
                Get Golden Visa
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
