export default function PageShell({
  title,
  className = "",
  children,
}: {
  title: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-[88%] max-w-[1115px] pb-[clamp(48px,7vw,96px)] font-light ${className}`}
    >
      <h1 className="mt-2 mb-6 text-[clamp(26px,3.9vw,48px)] leading-[1.1] tracking-[-0.03em] md:mb-10">
        {title}
      </h1>
      {children}
    </div>
  );
}
