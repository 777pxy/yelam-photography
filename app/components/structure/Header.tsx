import { JSX } from "react/jsx-runtime";

function HeaderLink(name: string, href: string): JSX.Element {
  return (
    <div>
      <a href={href} className="text-black">
        {name}
      </a>
    </div>
  );
}

export default function Header(): JSX.Element {
  // TODO: the full stop should be a square but its fine for now
  return (
    <div className="flex flex-col items-center sticky">
      <div className="text-7xl mt-15">
        <span className="text-text font-medium tracking-[-0.10]">
          Yelam Lawoti
        </span>
        <span className="text-red-700">.</span>
      </div>
      <div className="flex text-3xl font-light justify-between gap-20 md:gap-8 lg:gap-100 m-20">
        {HeaderLink("Portfolio", "/")}
        {HeaderLink("Gallery", "/")}
        {HeaderLink("About", "/")}
      </div>
    </div>
  );
}
