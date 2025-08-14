import { ArtworkCard } from '@/components/exhibition/artwork-card';
import type { Artwork } from '@/types';

const artworks: Artwork[] = [
  {
    id: '1',
    title: 'xxx',
    artistName: '홍길동',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'abstract painting',
    description: 'xxx',
    medium: '캔버스에 유채',
    dimensions: '60cm x 90cm',
    price: 1500000,
  },
  {
    id: '2',
    title: 'yyy',
    artistName: '윤동주',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'modern sculpture',
    description: 'yyy',
    medium: '재생 목재',
    dimensions: '30cm x 120cm x 25cm',
    price: 3000000,
  },
  {
    id: '3',
    title: 'zzz',
    artistName: '김아무개',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'digital art',
    description: 'zzz',
    medium: '디지털',
    dimensions: '75cm x 75cm',
    price: 1000000,
  },
  {
    id: '4',
    title: 'aaa',
    artistName: '김해경',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'watercolor landscape',
    description: 'aaa',
    medium: '종이에 수채',
    dimensions: '45cm x 60cm',
    price: 1200000,
  },
    {
    id: '5',
    title: 'bbb',
    artistName: '김유정',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'street photography',
    description: 'bbb',
    medium: '사진',
    dimensions: '50cm x 70cm',
    price: 800000,
  },
  {
    id: '6',
    title: 'ccc',
    artistName: '현진건',
    imageUrl: 'https://placehold.co/400x400.png',
    aiHint: 'ceramic art',
    description: 'ccc',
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
