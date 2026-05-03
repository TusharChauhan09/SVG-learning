"use client";
import { animate } from "motion";
import { motion } from "motion/react";

export default function SVGIcons() {
  return (
    <motion.div
      whileHover={"animate"}
      className="item-center flex h-30 w-30 items-center justify-center rounded-md bg-white p-1 shadow-sm"
    >
      <BellSVG />
      {/* <CircleSVG /> */}
    </motion.div>
  );
}

export const BellSVG = () => {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-neutral-500"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />

      <motion.path
        variants={{
          animate: {
            x: [0, -3, 3, 0],
            y: [0, -1, -1, 0],
          },
        }}
        transition={{
          duration: 1,
          ease: "easeInOut",
        }}
        d="M14.235 19c.865 0 1.322 1.024 .745 1.668a3.992 3.992 0 0 1 -2.98 1.332a3.992 3.992 0 0 1 -2.98 -1.332c-.552 -.616 -.158 -1.579 .634 -1.661l.11 -.006h4.471z"
      />

      <motion.path
        variants={{
          animate: {
            rotate: [0,10,-10,0]
          }
        }}
        transition={{
          duration: 1,
          ease: "easeInOut"
        }}
      d="M12 2c1.358 0 2.506 .903 2.875 2.141l.046 .171l.008 .043a8.013 8.013 0 0 1 4.024 6.069l.028 .287l.019 .289v2.931l.021 .136a3 3 0 0 0 1.143 1.847l.167 .117l.162 .099c.86 .487 .56 1.766 -.377 1.864l-.116 .006h-16c-1.028 0 -1.387 -1.364 -.493 -1.87a3 3 0 0 0 1.472 -2.063l.021 -.143l.001 -2.97a8 8 0 0 1 3.821 -6.454l.248 -.146l.01 -.043a3.003 3.003 0 0 1 2.562 -2.29l.182 -.017l.176 -.004z" />
    </motion.svg>
  );
};

export const CircleSVG = () => {
  return (
    <motion.svg
      xmlns="http://www.w3.org/2000/svg"
      direction="ltr"
      width="293.66591163115066"
      height="161.7351585743989"
      viewBox="132.46819123354825 308.33243291983183 293.66591163115066 161.7351585743989"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs />
      <g transform="matrix(1, 0, 0, 1, 134.4, 311.2)" opacity="1">
        <motion.path
          initial={{
            pathLength: 0,
          }}
          animate={{
            pathLength: 1,
          }}
          transition={{
            duration: 2,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "reverse",
          }}
          strokeWidth="3.5"
          d="M -0.0269 77.9593 C 0.4632 34.3174 65.1133 -0.6043 144.8632 -0.6043 C 224.0878 0.898 288.7379 35.8198 288.7379 78.898 C 289.3868 122.0352 224.7367 156.957 144.9868 156.957 C 64.6232 155.9593 -0.0269 121.0375 -0.0269 77.9593 M -0.0392 77.5538 C 0.5547 35.2292 65.2047 0.3074 144.9547 0.3074 C 224.7623 -0.7737 289.4124 34.1481 289.4124 77.2263 C 288.5382 122.1305 223.8881 157.0523 144.1382 157.0523 C 64.6109 155.5538 -0.0392 120.632 -0.0392 77.5538"
          fill="currentColor"
          stroke="currentColor"
          className="fill-none stroke-green-500"
        />
      </g>
    </motion.svg>
  );
};
