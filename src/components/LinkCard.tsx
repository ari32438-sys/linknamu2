type LinkCardProps = {
  title: string;
  url: string;
  iconUrl?: string;
};

export default function LinkCard({ title, url, iconUrl }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex w-full items-center gap-3 rounded-2xl border border-zinc-100 bg-white px-4 py-3.5 text-sm font-medium text-zinc-900 shadow-sm shadow-zinc-200/60 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:shadow-none dark:hover:bg-zinc-700"
    >
      {iconUrl ? (
        <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-zinc-100 dark:bg-zinc-700">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={iconUrl} alt="" className="h-full w-full object-cover" />
        </span>
      ) : null}
      <span className="flex-1 text-center">{title}</span>
    </a>
  );
}
