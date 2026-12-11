export default function Footer() {
  return (
    <footer className="bg-footer-background text-sm leading-relaxed text-footer-text md:text-[15px]">
      <div className="mx-auto w-[88%] max-w-[1115px] pt-10 pb-6 md:pt-14 md:pb-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:justify-between">
          <div>
            <p>
              Email:{" "}
              <a
                href="mailto:yelamlawoti@gmail.com"
                className="underline-offset-4 hover:underline"
              >
                yelamlawoti@gmail.com
              </a>
            </p>
            <p>
              Instagram:{" "}
              <a
                href="https://www.instagram.com/easymomeyrifle"
                className="underline-offset-4 hover:underline"
              >
                @Easymomeyrifle
              </a>
            </p>
          </div>
          <div className="sm:text-right">
            <p>Website Design by: Yelam Lawoti</p>
            <p>Website by: Praj Yakha</p>
          </div>
        </div>
        <p className="mt-8 border-t border-footer-text/30 pt-4 text-xs md:mt-10">
          All Images and Original Text © 2026 Yelam Lawoti
        </p>
      </div>
    </footer>
  );
}
