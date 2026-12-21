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

function heroImage(): SiteImage {
  return {
    src: "/images/clean-stock/hero-2048.webp",
    srcSet: "/images/clean-stock/hero-960.webp 960w, /images/clean-stock/hero-2048.webp 2048w",
    width: 2048,
    height: 1639,
  };
}

/** Illustrative stock photography; none of these images document customer work. */
export const images = {
  hero: heroImage(),
  residential: responsiveImage("residential", 1600, 959),
  office: responsiveImage("office", 1600, 1040),
  deep: responsiveImage("cleaning", 1600, 991),
  construction: heroImage(),
  about: responsiveImage("cleaning", 1600, 991),
  galleryLiving: heroImage(),
  galleryBedroom: responsiveImage("bedroom", 1600, 1600),
  galleryEquipment: responsiveImage("residential", 1600, 959),
  galleryMeeting: responsiveImage("office", 1600, 1040),
  galleryDetail: responsiveImage("cleaning", 1600, 991),
} as const;
