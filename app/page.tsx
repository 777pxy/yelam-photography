import HomePhoto from "./components/images/HomePhoto";
import { homePhotos } from "./images/home";

const [hero, leftPortrait, rightPortrait, feature, ...smallPhotos] = homePhotos;

const halfWidth = "(min-width: 1267px) 500px, 42vw";

export default function Home() {
  return (
    <div className="mx-auto mb-[clamp(48px,9vw,120px)] grid w-[88%] max-w-[1115px] grid-cols-2 gap-x-[clamp(20px,9vw,116px)] gap-y-[clamp(24px,4vw,48px)]">
      <h1 className="sr-only">Photography by Yelam Lawoti</h1>
      <HomePhoto
        photo={hero}
        sizes="(min-width: 1267px) 907px, 72vw"
        className="col-span-full w-[81.3%] justify-self-center"
        imageClassName="aspect-[722/481]"
        captionClassName="-ml-[11.5%] w-[123%]"
        preload
      />
      {[leftPortrait, rightPortrait].map((photo) => (
        <HomePhoto
          key={photo.name}
          photo={photo}
          sizes={halfWidth}
          imageClassName="aspect-[2/3]"
        />
      ))}
      <HomePhoto
        photo={feature}
        sizes="(min-width: 1267px) 1115px, 88vw"
        className="col-span-full"
        imageClassName="aspect-[1115/743]"
      />
      {smallPhotos.map((photo) => (
        <HomePhoto
          key={photo.name}
          photo={photo}
          sizes={halfWidth}
          imageClassName="aspect-[528/378]"
        />
      ))}
      <p className="col-span-full max-w-[60ch] text-[13px] leading-normal font-light md:text-[15px]">
        A unique encounter on the Paralympics. Photography by the resident
        independent artist. Words seen around Bristol.
      </p>
    </div>
  );
}
