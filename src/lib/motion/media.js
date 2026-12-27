// Media queries shared by gsap.matchMedia(), useMediaQuery() and lib/gsap.
export const DESKTOP = "(min-width: 768px)";
export const MOBILE = "(max-width: 767px)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
export const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const DESKTOP_MOTION = `${DESKTOP} and ${MOTION_OK}`;
export const MOBILE_MOTION = `${MOBILE} and ${MOTION_OK}`;
