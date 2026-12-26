type TagProps = {
  label: string;
};

export default function Tag({ label }: TagProps) {
  return (
    <span className="rounded-full bg-cream-100 px-3 py-1 text-xs font-medium capitalize text-coffee-800">
      {label}
    </span>
  );
}