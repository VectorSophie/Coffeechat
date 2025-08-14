import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { UserProfileCard } from '@/components/community/user-profile-card';
import type { UserProfile } from '@/types';

const users: UserProfile[] = [
  {
    id: '1',
    name: '홍길동',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'portrait photography',
    title: 'xxx',
    location: 'xxx',
    bio: 'xxx',
    skills: ['유화', '디지털 아트', '큐레이팅'],
  },
  {
    id: '2',
    name: '윤동주',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'professional headshot',
    title: 'yyy',
    location: 'yyy',
    bio: 'yyy',
    skills: ['조각', '목공', '지속가능성'],
  },
  {
    id: '3',
    name: '김아무개',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'developer portrait',
    title: 'zzz',
    location: 'zzz',
    bio: 'zzz',
    skills: ['three.js', '크리에이티브 코딩', 'AI 아트'],
  },
  {
    id: '4',
    name: '김해경',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'person smiling',
    title: 'aaa',
    location: 'aaa',
    bio: 'aaa',
    skills: ['수채화', '일러스트', '야외 사생'],
  },
    {
    id: '5',
    name: '김유정',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man with glasses',
    title: 'bbb',
    location: 'bbb',
    bio: 'bbb',
    skills: ['사진', '사진 편집', '도시 탐험'],
  },
  {
    id: '6',
    name: '현진건',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman looking away',
    title: 'ccc',
    location: 'ccc',
    bio: 'ccc',
    skills: ['도예', '도자기', '유약 바르기'],
  },
];


export default function CommunityPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 font-headline">우리 커뮤니티</h1>
      <p className="text-lg text-muted-foreground mb-8">
        창작자, 전문가, 그리고 열정가들과 연결되세요.
      </p>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="이름, 기술, 또는 위치로 검색..." className="pl-10" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((user) => (
          <UserProfileCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
