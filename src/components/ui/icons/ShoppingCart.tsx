import * as React from "react";

const SvgShoppingCart: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeWidth="1.5"
      d="M8 16.002h7.263c4.488 0 5.17-2.82 5.998-6.931.239-1.186.358-1.779.071-2.174s-.837-.395-1.938-.395H6"
    ></path>
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeWidth="1.5"
      d="M8 16.002 5.379 3.517a2 2 0 0 0-1.94-1.515H2.5"
    ></path>
    <path
      stroke="#fff"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M8.88 16.002h-.411C7.105 16.002 6 17.153 6 18.573a.42.42 0 0 0 .411.429H17.5"
    ></path>
    <path
      stroke="#fff"
      strokeWidth="1.5"
      d="M10.5 22.002a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM17.5 22.002a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
    ></path>
  </svg>
);

export default SvgShoppingCart;
