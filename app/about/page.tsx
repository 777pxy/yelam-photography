import type { Metadata } from "next";
import Image from "next/image";
import PageShell from "../components/structure/PageShell";
import metallicMask from "../images/about/metallic-mask.webp";
import yelamOnSofa from "../images/about/yelam-on-sofa.webp";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <PageShell title="About">
      <Image
        src={yelamOnSofa}
        alt="Yelam Lawoti seated on a sofa"
        sizes="(min-width: 1267px) 1115px, 88vw"
        placeholder="blur"
        preload
        className="aspect-[1110/739] w-full object-cover"
      />
      <p className="mx-auto my-[clamp(36px,5.5vw,72px)] max-w-[60ch] text-[clamp(17px,1.8vw,22px)] leading-[1.6] tracking-[-0.01em]">
        I typically photograph candids of cityscapes and travels from my
        university city of Bristol, to London. I shoot stills and video with a
        Panasonic S5 and take pride in my post-process. I like to stay behind
        the camera and show the world through my own eyes.
      </p>
      <Image
        src={metallicMask}
        alt="Close portrait through a metallic mask"
        sizes="(min-width: 1267px) 647px, 51vw"
        placeholder="blur"
        className="mx-auto aspect-[642/427] w-[58%] object-cover"
      />
    </PageShell>
  );
}
