import Image from "next/image";
import type { Photo } from "@/app/images/types";

export default function HomePhoto({
  photo,
  sizes,
  imageClassName,
  className = "",
  captionClassName = "",
  preload = false,
}: {
  photo: Photo;
  sizes: string;
  imageClassName: string;
  className?: string;
  captionClassName?: string;
  preload?: boolean;
}) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <Image
        src={photo.src}
        alt={photo.name}
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        className={`w-full object-cover ${imageClassName}`}
      />
      <figcaption
        className={`mt-2 border-t border-[#bcbcb5] pt-1.5 font-serif text-[13px] tracking-[-0.01em] text-[#212421] italic md:mt-5 md:pt-2 md:text-[15px] ${captionClassName}`}
      >
        {photo.name}
      </figcaption>
    </figure>
  );
}
