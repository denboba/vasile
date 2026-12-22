export interface SiteImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

function responsiveImage(name: string, width: number, height: number): SiteImage {
  const small = `/images/clean-stock/${name}-640.webp`;
  const large = `/images/clean-stock/${name}-1152.webp`;
  return {
    src: large,
    srcSet: `${small} 640w, ${large} 1152w`,
    width,
    height,
  };
}

/** Illustrative stock photography; none of it shows FirstVille staff or customer work. */
export const images = {
  hero: responsiveImage("cleaning", 1600, 991),
  residential: responsiveImage("residential-active", 2869, 3825),
  commercial: responsiveImage("office", 1600, 1040),
  deep: responsiveImage("deep-active", 3648, 5472),
  postConstruction: responsiveImage("construction-active", 3501, 2336),
  maintenance: responsiveImage("maintenance-wipe", 6016, 4016),
  eco: responsiveImage("residential", 1600, 959),
  area: {
    src: "/images/clean-stock/hero-2048.webp",
    srcSet: "/images/clean-stock/hero-960.webp 960w, /images/clean-stock/hero-2048.webp 2048w",
    width: 2048,
    height: 1639,
  },
} as const;
