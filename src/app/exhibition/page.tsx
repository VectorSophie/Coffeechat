import { ArtworkCard } from '@/components/exhibition/artwork-card';
import type { Artwork } from '@/types';

const artworks: Artwork[] = [
  {
    id: '1',
    title: '색수차',
    artistName: '제인 도',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'abstract painting',
    description: '도시 생활의 아름다운 혼돈을 표현하는 색과 빛의 생생한 탐구. 캔버스에 유화와 아크릴을 혼합하여 제작되었습니다.',
    medium: '캔버스에 유채',
    dimensions: '60cm x 90cm',
    price: 1500000,
  },
  {
    id: '2',
    title: '침묵의 감시자',
    artistName: '존 스미스',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'modern sculpture',
    description: '재생 목재로 만든 미니멀리스트 조각으로, 자연의 조용한 힘과 회복력을 상징합니다.',
    medium: '재생 목재',
    dimensions: '30cm x 120cm x 25cm',
    price: 3000000,
  },
  {
    id: '3',
    title: '디지털 드림',
    artistName: '알렉스 레이',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'digital art',
    description: '코드로 만든 제너레이티브 아트 작품으로, 인간의 창의성과 인공지능의 교차점을 탐구합니다.',
    medium: '디지털 프린트',
    dimensions: '75cm x 75cm',
    price: 1000000,
  },
  {
    id: '4',
    title: '해안의 평온',
    artistName: '에밀리 화이트',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'watercolor landscape',
    description: '새벽 해안의 고요한 아름다움을 포착한 섬세한 수채화입니다.',
    medium: '종이에 수채',
    dimensions: '45cm x 60cm',
    price: 1200000,
  },
    {
    id: '5',
    title: '도시 정글',
    artistName: '카를로스 그린',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'street photography',
    description: '도시 건축물 안의 숨겨진 패턴과 기하학을 찾는 흑백 사진입니다.',
    medium: '사진',
    dimensions: '50cm x 70cm',
    price: 800000,
  },
  {
    id: '6',
    title: '변태',
    artistName: '소피아 로렌',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'ceramic art',
    description: '개인의 성장과 변화를 나타내는 도자기 시리즈입니다.',
    medium: '도자기',
    dimensions: '다양함',
    price: 2200000,
  },
];

export default function ExhibitionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 font-headline">예술 작품 전시회</h1>
      <p className="text-lg text-muted-foreground mb-8">
        재능 있는 커뮤니티 예술가들의 독특한 작품을 만나보세요.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </div>
    </div>
  );
}
