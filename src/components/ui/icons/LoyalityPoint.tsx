import * as React from "react";

const SvgLoyalityPoints: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="25"
    height="24"
    fill="none"
    viewBox="0 0 25 24"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8.667 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12M18.757 10.37a6 6 0 1 1-7.75 7.63"
    ></path>
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M7.667 6h1v4M17.377 13.88l.7.71-2.82 2.82"
    ></path>
  </svg>
);

export default SvgLoyalityPoints;
