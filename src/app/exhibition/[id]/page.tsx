import Image from 'next/image';
import { ContactArtistForm } from '@/components/exhibition/contact-artist-form';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Mock data fetching. In a real app, this would fetch data based on params.id
const getArtworkDetails = async (id: string) => {
  console.log(`Fetching artwork with id: ${id}`);
  return {
    id: '1',
    title: 'xxx',
    artistName: '홍길동',
    imageUrl: '/images/01.jpg', // ✅ updated to .jpg
    aiHint: 'abstract painting',
    description: 'xxx',
    artistBio: 'xxx',
    medium: '캔버스에 유채',
    dimensions: '60cm x 90cm',
    price: 1500000,
  };
};

export default async function ArtworkDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const artwork = await getArtworkDetails(id);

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
          <h1 className="text-4xl lg:text-5xl font-bold font-headline mb-2">
            {artwork.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-4">
            작가: {artwork.artistName}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary">{artwork.medium}</Badge>
            <Badge variant="secondary">{artwork.dimensions}</Badge>
            <Badge variant="outline">
              ₩{artwork.price.toLocaleString()}
            </Badge>
          </div>
          <p className="text-base mb-6">{artwork.description}</p>

          <Separator className="my-6" />

          <h2 className="text-2xl font-bold font-headline mb-2">작가 소개</h2>
          <p className="text-muted-foreground mb-6">{artwork.artistBio}</p>

          <Separator className="my-6" />

          <ContactArtistForm
            artistName={artwork.artistName}
            artworkTitle={artwork.title}
          />
        </div>
      </div>
    </div>
  );
}
