import Image from 'next/image';
import { ContactArtistForm } from '@/components/exhibition/contact-artist-form';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Mock data fetching. In a real app, this would fetch data based on params.id
const getArtworkDetails = async (id: string) => {
  console.log(`Fetching artwork with id: ${id}`);
  return {
    id: '1',
    title: '색수차',
    artistName: '제인 도',
    imageUrl: 'https://placehold.co/800x800.png',
    aiHint: 'abstract painting',
    description: '도시 생활의 아름다운 혼돈을 표현하는 색과 빛의 생생한 탐구. 캔버스에 유화와 아크릴을 혼합하여 제작된 이 작품은 보는 이로 하여금 부조화 속에서 조화를 찾도록 초대합니다.',
    artistBio: '제인 도는 뉴욕을 기반으로 활동하는 현대 미술가입니다. 그녀의 작업은 도시 환경과 그 안의 인간 조건에 대한 추상적 표현에 중점을 둡니다. 그녀는 여러 국제 갤러리에서 소개되었습니다.',
    medium: '캔버스에 유채',
    dimensions: '60cm x 90cm',
    price: 1500000,
  };
};

export default async function ArtworkDetailPage({ params }: { params: { id: string } }) {
  const artwork = await getArtworkDetails(params.id);

  if (!artwork) {
    return <div>작품을 찾을 수 없습니다.</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="aspect-square relative rounded-lg overflow-hidden shadow-lg">
          <Image
            src={artwork.imageUrl}
            alt={artwork.title}
            fill
            className="object-cover"
            data-ai-hint={artwork.aiHint}
          />
        </div>
        
        <div>
          <h1 className="text-4xl lg:text-5xl font-bold font-headline mb-2">{artwork.title}</h1>
          <p className="text-xl text-muted-foreground mb-4">작가: {artwork.artistName}</p>
          <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{artwork.medium}</Badge>
              <Badge variant="secondary">{artwork.dimensions}</Badge>
              <Badge variant="outline">₩{artwork.price.toLocaleString()}</Badge>
          </div>
          <p className="text-base mb-6">{artwork.description}</p>

          <Separator className="my-6"/>

          <h2 className="text-2xl font-bold font-headline mb-2">작가 소개</h2>
          <p className="text-muted-foreground mb-6">{artwork.artistBio}</p>
          
          <Separator className="my-6"/>

          <ContactArtistForm artistName={artwork.artistName} artworkTitle={artwork.title} />
        </div>
      </div>
    </div>
  );
}
