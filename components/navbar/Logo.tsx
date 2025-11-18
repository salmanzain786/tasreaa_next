"use client";

import { Bars3BottomLeftIcon } from "@heroicons/react/16/solid";
import { useRouter } from "next/navigation";

const logo = "/images/logo2.svg";
interface LogoProps {
  handleMenuToggle: () => void;
}

const Logo = ({ handleMenuToggle }: LogoProps) => {
  const router = useRouter();

  return (
    <div
      style={{ cursor: "pointer" }}
      className="logo"
      onClick={() => router.push("/")}
    >
      <img src={logo} alt="logo" />

      <div className="mobile-icon d-none" onClick={handleMenuToggle}>
        <Bars3BottomLeftIcon
          height={35}
          width={35}
          color="#53c0b3"
        ></Bars3BottomLeftIcon>
      </div>
    </div>
  );
};

export default Logo;
