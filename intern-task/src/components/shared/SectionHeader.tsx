interface SectionHeaderProps {
  label: string;
  title: string;
  description?: string;
  center?: boolean;
}

export default function SectionHeader({
  label,
  title,
  description,
  center = false,
}: SectionHeaderProps) {
  return (
    <div className={center ? "text-center" : ""}>
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">
        {label}
      </p>

      <h2 className="mt-4 text-4xl font-bold text-slate-900">{title}</h2>

      {description && (
        <p
          className={`mt-5 text-slate-500 leading-8 ${
            center ? "mx-auto max-w-2xl" : "max-w-lg"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
