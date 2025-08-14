import { ArtworkCard } from '@/components/exhibition/artwork-card';
import type { Artwork } from '@/types';

const artworks: Artwork[] = [
  { id: '1', title: 'aaa', artistName: '홍길동', imageUrl: '/images/01.jpg', aiHint: 'abstract painting', description: 'aaa', medium: '캔버스에 유채', dimensions: '60cm x 90cm', price: 1500000 },
  { id: '2', title: 'bbb', artistName: '윤동주', imageUrl: '/images/02.jpg', aiHint: 'modern sculpture', description: 'bbb', medium: '재생 목재', dimensions: '30cm x 120cm x 25cm', price: 3000000 },
  { id: '3', title: 'ccc', artistName: '김아무개', imageUrl: '/images/03.jpg', aiHint: 'digital art', description: 'ccc', medium: '디지털', dimensions: '75cm x 75cm', price: 1000000 },
  { id: '4', title: 'ddd', artistName: '김해경', imageUrl: '/images/04.jpg', aiHint: 'watercolor landscape', description: 'ddd', medium: '종이에 수채', dimensions: '45cm x 60cm', price: 1200000 },
  { id: '5', title: 'eee', artistName: '김유정', imageUrl: '/images/05.jpg', aiHint: 'street photography', description: 'eee', medium: '사진', dimensions: '50cm x 70cm', price: 800000 },
  { id: '6', title: 'fff', artistName: '현진건', imageUrl: '/images/06.jpg', aiHint: 'ceramic art', description: 'fff', medium: '도자기', dimensions: '다양함', price: 2200000 },
  { id: '7', title: 'ggg', artistName: '박문수', imageUrl: '/images/07.jpg', aiHint: 'oil painting', description: 'ggg', medium: '캔버스에 유화', dimensions: '50cm x 70cm', price: 1800000 },
  { id: '8', title: 'hhh', artistName: '이순신', imageUrl: '/images/08.jpg', aiHint: 'ink drawing', description: 'hhh', medium: '먹지', dimensions: '60cm x 80cm', price: 900000 },
  { id: '9', title: 'iii', artistName: '강감찬', imageUrl: '/images/09.jpg', aiHint: 'digital illustration', description: 'iii', medium: '디지털', dimensions: '100cm x 100cm', price: 2500000 },
  { id: '10', title: 'jjj', artistName: '유관순', imageUrl: '/images/10.jpg', aiHint: 'acrylic', description: 'jjj', medium: '캔버스에 아크릴', dimensions: '80cm x 60cm', price: 1600000 },
  { id: '11', title: 'kkk', artistName: '안중근', imageUrl: '/images/11.jpg', aiHint: 'photography', description: 'kkk', medium: '사진', dimensions: '50cm x 70cm', price: 1200000 },
  { id: '12', title: 'lll', artistName: '신사임당', imageUrl: '/images/12.jpg', aiHint: 'calligraphy', description: 'lll', medium: '한지에 서예', dimensions: '60cm x 90cm', price: 1400000 },
  { id: '13', title: 'mmm', artistName: '세종대왕', imageUrl: '/images/13.jpg', aiHint: 'historical painting', description: 'mmm', medium: '캔버스에 유채', dimensions: '70cm x 100cm', price: 3000000 },
  { id: '14', title: 'nnn', artistName: '황진이', imageUrl: '/images/14.jpg', aiHint: 'watercolor portrait', description: 'nnn', medium: '종이에 수채', dimensions: '45cm x 60cm', price: 1100000 },
  { id: '15', title: 'ooo', artistName: '정약용', imageUrl: '/images/15.jpg', aiHint: 'sculpture', description: 'ooo', medium: '석재', dimensions: '120cm x 40cm x 40cm', price: 4000000 },
  { id: '16', title: 'ppp', artistName: '김구', imageUrl: '/images/16.jpg', aiHint: 'mixed media', description: 'ppp', medium: '혼합 매체', dimensions: '80cm x 80cm', price: 2000000 },
  { id: '17', title: 'qqq', artistName: '윤봉길', imageUrl: '/images/17.jpg', aiHint: 'ceramic', description: 'qqq', medium: '도자기', dimensions: '다양함', price: 2300000 },
];


export default function ExhibitionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-2 font-headline">예술 작품 전시회</h1>
      <p className="text-lg text-muted-foreground mb-4">
        재능 있는 커뮤니티 예술가들의 독특한 작품을 만나보세요.
      </p>

      {/* Scrollable container */}
      <div className="h-[80vh] overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {artworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </div>
    </div>
  );
}
