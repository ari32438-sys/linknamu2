import Profile from "@/components/Profile";
import LinkList, { LinkItem } from "@/components/LinkList";

const links: LinkItem[] = [
  {
    id: "1",
    title: "인스타그램",
    url: "https://www.instagram.com/mjstory_1/",
    iconUrl: "/인스타그램.png",
  },
  {
    id: "2",
    title: "블로그",
    url: "https://blog.naver.com/ari324",
    iconUrl: "/블로그.png",
  },
  {
    id: "3",
    title: "유튜브",
    url: "https://www.youtube.com/@%EC%95%84%EB%A6%AC%EC%95%84%ED%8A%B8",
    iconUrl: "/유튜브.png",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center bg-gradient-to-b from-zinc-200 via-zinc-100 to-zinc-200 px-4 py-10 dark:from-zinc-950 dark:via-black dark:to-zinc-950">
      <div className="flex w-full max-w-sm flex-col items-center gap-8 rounded-[2rem] bg-white px-6 py-10 shadow-xl shadow-zinc-300/40 dark:bg-zinc-900 dark:shadow-black/40">
        <Profile
          name="이병한"
          bio="AI 1인기업가 | 50대 직장인에서 전환 중"
          imageUrl="/프로필사진.jpg"
        />
        <LinkList links={links} />
      </div>
    </div>
  );
}
