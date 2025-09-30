import * as React from "react";

const SvgElementUser: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    viewBox="0 0 22 22"
  >
    <circle
      cx="11"
      cy="9.166"
      r="2.75"
      stroke="#fff"
      strokeLinecap="round"
    ></circle>
    <circle cx="11" cy="11" r="8.25" stroke="#fff"></circle>
    <path
      stroke="#fff"
      strokeLinecap="round"
      d="M16.5 17.147c-.324-.974-1.04-1.836-2.034-2.45S12.254 13.75 11 13.75c-1.253 0-2.472.333-3.466.947s-1.71 1.476-2.034 2.45"
    ></path>
  </svg>
);

export default SvgElementUser;
