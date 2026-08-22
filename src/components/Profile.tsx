type ProfileProps = {
  name: string;
  bio: string;
  imageUrl?: string;
};

export default function Profile({ name, bio, imageUrl }: ProfileProps) {
  return (
    <div className="flex flex-col items-center gap-4 text-center">
      <div className="h-24 w-24 overflow-hidden rounded-2xl bg-gradient-to-br from-sky-300 to-cyan-400 p-1 shadow-lg shadow-sky-200/60 dark:shadow-none">
        <div className="h-full w-full overflow-hidden rounded-[0.9rem] bg-white dark:bg-zinc-800">
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt={name}
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-full w-full text-zinc-400 dark:text-zinc-500"
            >
              <path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5Zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5Z" />
            </svg>
          )}
        </div>
      </div>
      <h1 className="text-lg font-bold text-zinc-900 dark:text-zinc-50">
        {name}
      </h1>
      <p className="max-w-xs text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {bio}
      </p>
    </div>
  );
}
