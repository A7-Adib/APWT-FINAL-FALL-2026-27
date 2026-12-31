type RenderInfoProps = {
  label: string;
};

export default function RenderInfo({ label }: RenderInfoProps) {
  const renderedAt = new Date().toLocaleTimeString();

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
      <span className="font-semibold text-brand dark:text-blue-400">
        {label}
      </span>
      <span className="mx-2 text-zinc-400">|</span>
      <span className="text-zinc-600 dark:text-zinc-300">
        Rendered at: {renderedAt}
      </span>
    </div>
  );
}
