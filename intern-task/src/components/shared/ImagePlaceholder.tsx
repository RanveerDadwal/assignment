interface Props {
  className?: string;
  text?: string;
}

export default function ImagePlaceholder({
  className = "",
  text = "IMAGE",
}: Props) {
  return (
    <div
      className={`
        flex
        items-center
        justify-center
        rounded-3xl
        border-2
        border-dashed
        border-slate-300
        bg-slate-100
        text-slate-400
        ${className}
      `}
    >
      {text}
    </div>
  );
}
