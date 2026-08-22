import LinkCard from "./LinkCard";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  iconUrl?: string;
};

type LinkListProps = {
  links: LinkItem[];
};

export default function LinkList({ links }: LinkListProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      {links.map((link) => (
        <LinkCard
          key={link.id}
          title={link.title}
          url={link.url}
          iconUrl={link.iconUrl}
        />
      ))}
    </div>
  );
}
