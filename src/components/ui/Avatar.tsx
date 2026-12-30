export default function Avatar({ name, image, size = 40 }: { name?: string; image?: string | null; size?: number }) {
  const style = { width: size, height: size };
  if (image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={image} alt={name ?? "Profile"} style={style} className="shrink-0 rounded-full object-cover" />;
  }
  return (
    <span style={style} className="flex shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
      {name?.charAt(0).toUpperCase() || "U"}
    </span>
  );
}
