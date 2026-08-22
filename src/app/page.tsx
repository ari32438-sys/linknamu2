import Profile from "@/components/Profile";
import LinkList, { LinkItem } from "@/components/LinkList";

const links: LinkItem[] = [
  { id: "1", title: "인스타그램", url: "#" },
  { id: "2", title: "블로그", url: "#" },
  { id: "3", title: "유튜브", url: "#" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-zinc-50 px-6 py-16 dark:bg-black">
      <div className="flex w-full max-w-sm flex-col items-center gap-8">
        <Profile name="아리" bio="1인기업가에 성큼 다가선 50대 직장인" />
        <LinkList links={links} />
      </div>
    </div>
  );
}
