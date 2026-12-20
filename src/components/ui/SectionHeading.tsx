
type SectionHeadingProps = {
  label: string;
  heading: string;
  description: string;
};

export default function SectionHeading({
  label,
  heading,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600">
        {label}
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
        {heading}
      </h2>

      <p className="mt-4 text-base leading-7 text-gray-600">
        {description}
      </p>
    </div>
  );
}
