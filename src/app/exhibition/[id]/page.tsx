import Image from 'next/image';
import { ContactArtistForm } from '@/components/exhibition/contact-artist-form';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

// Mock data fetching. In a real app, this would fetch data based on params.id
const getArtworkDetails = async (id: string) => {
  console.log(`Fetching artwork with id: ${id}`);
  return {
    id: '1',
    title: 'Chromatic Aberration',
    artistName: 'Jane Doe',
    imageUrl: 'https://placehold.co/800x800.png',
    aiHint: 'abstract painting',
    description: 'A vibrant exploration of color and light, representing the beautiful chaos of urban life. Created using a mix of oil and acrylic on canvas, this piece invites the viewer to find harmony in dissonance.',
    artistBio: 'Jane Doe is a contemporary artist based in New York. Her work focuses on abstract representations of urban environments and the human condition within them. She has been featured in several international galleries.',
    medium: 'Oil on canvas',
    dimensions: '24" x 36"',
    price: 1200,
  };
};

export default async function ArtworkDetailPage({ params }: { params: { id: string } }) {
  const artwork = await getArtworkDetails(params.id);

  if (!artwork) {
    return <div>Artwork not found.</div>;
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
          <p className="text-xl text-muted-foreground mb-4">by {artwork.artistName}</p>
          <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="secondary">{artwork.medium}</Badge>
              <Badge variant="secondary">{artwork.dimensions}</Badge>
              <Badge variant="outline">${artwork.price.toLocaleString()}</Badge>
          </div>
          <p className="text-base mb-6">{artwork.description}</p>

          <Separator className="my-6"/>

          <h2 className="text-2xl font-bold font-headline mb-2">About the Artist</h2>
          <p className="text-muted-foreground mb-6">{artwork.artistBio}</p>
          
          <Separator className="my-6"/>

          <ContactArtistForm artistName={artwork.artistName} artworkTitle={artwork.title} />
        </div>
      </div>
    </div>
  );
}
