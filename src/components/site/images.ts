import heroSmall from "@/assets/hero-960.webp.asset.json";
import heroLarge from "@/assets/hero-2048.webp.asset.json";
import residentialSmall from "@/assets/residential-640.webp.asset.json";
import residentialLarge from "@/assets/residential-1152.webp.asset.json";
import officeSmall from "@/assets/office-640.webp.asset.json";
import officeLarge from "@/assets/office-1152.webp.asset.json";
import deepSmall from "@/assets/deep-640.webp.asset.json";
import deepLarge from "@/assets/deep-1152.webp.asset.json";
import constructionSmall from "@/assets/construction-640.webp.asset.json";
import constructionLarge from "@/assets/construction-1152.webp.asset.json";
import aboutSmall from "@/assets/about-640.webp.asset.json";
import aboutLarge from "@/assets/about-1152.webp.asset.json";
import galleryLivingSmall from "@/assets/gallery-living-640.webp.asset.json";
import galleryLivingLarge from "@/assets/gallery-living-1152.webp.asset.json";
import galleryBedroomSmall from "@/assets/gallery-bedroom-640.webp.asset.json";
import galleryBedroomLarge from "@/assets/gallery-bedroom-1152.webp.asset.json";
import galleryEquipmentSmall from "@/assets/gallery-equipment-640.webp.asset.json";
import galleryEquipmentLarge from "@/assets/gallery-equipment-1152.webp.asset.json";
import galleryMeetingSmall from "@/assets/gallery-meeting-640.webp.asset.json";
import galleryMeetingLarge from "@/assets/gallery-meeting-1152.webp.asset.json";

export interface SiteImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

function image(
  small: { url: string },
  large: { url: string },
  smallWidth: number,
  largeWidth: number,
  width: number,
  height: number,
): SiteImage {
  return {
    src: large.url,
    srcSet: `${small.url} ${smallWidth}w, ${large.url} ${largeWidth}w`,
    width,
    height,
  };
}

/** Illustrative photography: not photos of FirstVille's own completed work. */
export const images = {
  hero: image(heroSmall, heroLarge, 960, 2048, 2048, 1152),
  residential: image(residentialSmall, residentialLarge, 640, 1152, 1152, 1440),
  office: image(officeSmall, officeLarge, 640, 1152, 1152, 1440),
  deep: image(deepSmall, deepLarge, 640, 1152, 1152, 1440),
  construction: image(constructionSmall, constructionLarge, 640, 1152, 1152, 1440),
  about: image(aboutSmall, aboutLarge, 640, 1152, 1152, 1440),
  galleryLiving: image(galleryLivingSmall, galleryLivingLarge, 640, 1152, 1152, 768),
  galleryBedroom: image(galleryBedroomSmall, galleryBedroomLarge, 640, 1152, 1152, 1440),
  galleryEquipment: image(galleryEquipmentSmall, galleryEquipmentLarge, 640, 1152, 1152, 768),
  galleryMeeting: image(galleryMeetingSmall, galleryMeetingLarge, 640, 1152, 1152, 768),
} as const;
