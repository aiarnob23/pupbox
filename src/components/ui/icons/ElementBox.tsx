import * as React from "react";

const SvgElementBox: React.FC<React.SVGProps<SVGElement>> = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    fill="none"
    viewBox="0 0 22 22"
  >
    <path
      stroke="#fff"
      strokeLinecap="round"
      d="M8.25 11a2.75 2.75 0 0 0 5.5 0"
    ></path>
    <path
      stroke="#fff"
      d="M4.125 8.07c0-.585 0-.877.081-1.153l.01-.032c.085-.274.247-.517.571-1.004.565-.847.848-1.27 1.274-1.506q.024-.014.048-.026c.433-.224.942-.224 1.96-.224h5.862c1.018 0 1.527 0 1.96.224l.048.026c.426.235.709.659 1.274 1.506.324.487.486.73.571 1.004l.01.032c.081.276.081.568.081 1.152v5.806c0 1.886 0 2.828-.586 3.414s-1.528.586-3.414.586h-5.75c-1.886 0-2.828 0-3.414-.586s-.586-1.528-.586-3.414z"
    ></path>
    <path stroke="#fff" strokeLinecap="round" d="M4.125 8.709h13.75"></path>
  </svg>
);

export default SvgElementBox;
