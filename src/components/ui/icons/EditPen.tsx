import * as React from "react";

const SvgEditPen = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="17"
    height="17"
    fill="none"
    viewBox="0 0 17 17"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.333"
      d="M8.879 13.836h6M11.796 2.914a1.415 1.415 0 1 1 2 2.002L5.79 12.923a1.33 1.33 0 0 1-.57.338l-1.914.558a.334.334 0 0 1-.414-.413l.559-1.915c.063-.215.179-.41.337-.57z"
    ></path>
  </svg>
);

export default SvgEditPen;
