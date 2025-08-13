import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { UserProfileCard } from '@/components/community/user-profile-card';
import type { UserProfile } from '@/types';

const users: UserProfile[] = [
  {
    id: '1',
    name: '제인 도',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'portrait photography',
    title: '현대 미술가',
    location: '미국 뉴욕',
    bio: '예술과 기술의 교차점을 탐구합니다. 포용적인 공간을 만드는 데 열정적입니다.',
    skills: ['유화', '디지털 아트', '큐레이팅'],
  },
  {
    id: '2',
    name: '존 스미스',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'professional headshot',
    title: '조각가 & 목수',
    location: '영국 런던',
    bio: '재생 재료로 이야기를 만듭니다. 지속 가능한 예술 활동을 믿습니다.',
    skills: ['조각', '목공', '지속가능성'],
  },
  {
    id: '3',
    name: '알렉스 레이',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'developer portrait',
    title: '제너레이티브 아티스트 & 코더',
    location: '일본 도쿄',
    bio: '코드는 저의 캔버스입니다. 인식을 바꾸는 제너레이티브 아트를 만듭니다.',
    skills: ['p5.js', '크리에이티브 코딩', 'AI 아트'],
  },
  {
    id: '4',
    name: '에밀리 화이트',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'person smiling',
    title: '수채화가',
    location: '프랑스 파리',
    bio: '수채화로 자연의 평온한 순간을 포착합니다.',
    skills: ['수채화', '일러스트', '야외 사생'],
  },
    {
    id: '5',
    name: '카를로스 그린',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'man with glasses',
    title: '사진작가',
    location: '독일 베를린',
    bio: '제 렌즈를 통해 도시 풍경 속에서 아름다움을 찾습니다.',
    skills: ['사진', '사진 편집', '도시 탐험'],
  },
  {
    id: '6',
    name: '소피아 로렌',
    avatarUrl: 'https://placehold.co/100x100.png',
    aiHint: 'woman looking away',
    title: '도예가',
    location: '이탈리아 로마',
    bio: '변화와 성장을 이야기하는 형태로 흙을 빚습니다.',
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
