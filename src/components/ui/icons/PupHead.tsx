
import * as React from "react";

const SvgPupHead = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="25"
    fill="none"
    viewBox="0 0 24 25"
    {...props}
  >
    <path
      stroke="#0D4F5B"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M11.25 16.75h1.5l-.75.75zM16 14.5v.5"
    ></path>
    <path
      stroke="#0D4F5B"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4.42 11.746a13.2 13.2 0 0 0-.42 3.31c0 4.171 3.582 6.443 8 6.443s8-2.272 8-6.444a11.7 11.7 0 0 0-.493-3.309M8 14.5v.5"
    ></path>
    <path
      stroke="#0D4F5B"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8.499 8.999c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235a7.5 7.5 0 0 1 3.849.042c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5"
    ></path>
  </svg>
);

export default SvgPupHead;
