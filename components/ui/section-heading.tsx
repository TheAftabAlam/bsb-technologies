export function SectionHeading({
  title,
  children,
  id,
  as: Tag = "h2",
}: {
  title: string;
  children?: React.ReactNode;
  id?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="reveal max-w-3xl">
      <Tag id={id} className={Tag === "h1" ? "title-xl" : "title-lg"}>
        {title}
      </Tag>
      {children && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-mist">{children}</p>}
    </div>
  );
}
