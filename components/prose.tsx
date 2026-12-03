export function Prose({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const paragraphs = text.split(/\n\n+/);
  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => (
        <p key={index} className="mt-4 whitespace-pre-wrap first:mt-0">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
