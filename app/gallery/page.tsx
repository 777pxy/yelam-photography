import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "../components/structure/PageShell";
import { galleryPhotos } from "../images/gallery";

export const metadata: Metadata = { title: "Gallery" };

export default function Gallery() {
  return (
    <PageShell title="Gallery">
      <div className="grid grid-cols-2 gap-2.5 md:gap-[26px]">
        {galleryPhotos.map((photo, index) => (
          <figure
            key={photo.name}
            className="aspect-[579/390] overflow-hidden bg-[#e8e7e2] last:aspect-[2731/4096]"
          >
            <Image
              src={photo.src}
              alt={photo.name}
              sizes="(min-width: 1267px) 545px, 44vw"
              placeholder="blur"
              loading={index < 4 ? "eager" : "lazy"}
              className="size-full object-cover"
            />
          </figure>
        ))}
      </div>
      <p className="mt-5 font-serif text-[15px] font-normal tracking-[-0.01em] text-[#46563f] italic md:mt-10 md:text-xl">
        Gallery of photos taken in 2025 and 2026
      </p>
    </PageShell>
  );
}
