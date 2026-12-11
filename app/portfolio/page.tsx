import type { Metadata } from "next";
import PageShell from "../components/structure/PageShell";

export const metadata: Metadata = { title: "Portfolio" };

export default function Portfolio() {
  return (
    <PageShell title="Portfolio">
      <div className="max-w-[60ch] text-[clamp(17px,1.8vw,22px)] leading-[1.6] tracking-[-0.01em]">
        <p>Artells media:</p>
        <p>
          <a
            href="https://artellsmagazine.com/nature"
            className="break-words text-[#5479ff] hover:underline"
          >
            https://artellsmagazine.com/nature
          </a>{" "}
          - issue 4257
        </p>
        <p className="mt-10">Pinterest:</p>
        <p>@easymomeyrifle</p>
      </div>
    </PageShell>
  );
}
