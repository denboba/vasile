import { useSite } from "@/i18n/site-context";
import { cn } from "@/lib/utils";

import { images, type SiteImage } from "./images";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const layout: readonly { image: SiteImage; wrapper: string; frame: string; sizes: string }[] = [
  {
    image: images.galleryLiving,
    wrapper: "col-span-2 lg:col-span-7",
    frame: "aspect-[3/2] lg:aspect-auto lg:h-[34rem]",
    sizes: "(min-width: 1024px) 56vw, 100vw",
  },
  {
    image: images.galleryBedroom,
    wrapper: "col-span-1 lg:col-span-5",
    frame: "aspect-[4/5] lg:aspect-auto lg:h-[34rem]",
    sizes: "(min-width: 1024px) 40vw, 50vw",
  },
  {
    image: images.galleryDetail,
    wrapper: "col-span-1 lg:order-last lg:col-span-4",
    frame: "aspect-[4/5] lg:aspect-auto lg:h-[24rem]",
    sizes: "(min-width: 1024px) 32vw, 50vw",
  },
  {
    image: images.galleryEquipment,
    wrapper: "col-span-2 lg:col-span-4",
    frame: "aspect-[3/2] lg:aspect-auto lg:h-[24rem]",
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
  {
    image: images.galleryMeeting,
    wrapper: "col-span-2 lg:col-span-4",
    frame: "aspect-[3/2] lg:aspect-auto lg:h-[24rem]",
    sizes: "(min-width: 1024px) 32vw, 100vw",
  },
];

/** Caption order follows the content list: living, bedroom, equipment, meeting, detail. */
const captionIndex: readonly number[] = [0, 1, 4, 2, 3];

export function Gallery() {
  const { t } = useSite();
  return (
    <section aria-labelledby="gallery-title" className="py-24 lg:py-36">
      <div className="site-container">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="gallery-title" label={t.gallery.label} title={t.gallery.title} />
          <p className="text-sm text-muted-foreground">{t.gallery.note}</p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-3 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          {layout.map((slot, index) => {
            const item = t.gallery.items[captionIndex[index] ?? index];
            if (!item) return null;
            return (
              <Reveal key={item.caption} className={slot.wrapper}>
                <figure className="group">
                  <div className={cn("overflow-hidden rounded-lg bg-muted", slot.frame)}>
                    <Photo
                      image={slot.image}
                      alt={item.alt}
                      sizes={slot.sizes}
                      className="transition-transform duration-[1400ms] ease-soft group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {item.caption}
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
